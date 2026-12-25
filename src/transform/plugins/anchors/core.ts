import type {StateCore} from '../../typings';
import type {Token} from 'markdown-it' with {'resolution-mode': 'import'};
import type {MarkdownItPluginCb} from '../typings';

import GithubSlugger from 'github-slugger';
import slugify from 'slugify';

import {isFootnoteBody} from '../../footnote-data';
import {headingInfo} from '../../utils';
import {isLinkTitleEnv} from '../../document-context-core';
import {findTitleIndex} from '../../title';

import {ANCHOR_TITLES} from './constants';
import {
    getCustomIds,
    hasEmptyShorthandId,
    removeCustomId,
    removeCustomIds,
    trimHeadingWhitespace,
} from './custom-id';

function createAnchorButtonTokens(
    state: StateCore,
    id: string,
    setId = false,
    href: string,
    title: string,
) {
    const open = new state.Token('anchor_open', 'button', 1);
    const close = new state.Token('anchor_close', 'button', -1);

    if (setId) {
        open.attrSet('id', id);
    }

    open.attrSet('class', 'yfm-clipboard-anchor');
    open.attrSet('data-href', href + '#' + id);
    open.attrSet('aria-label', title);
    open.attrSet('title', title);

    return [open, close];
}

function createAnchorLinkTokens(
    state: StateCore,
    id: string,
    setId = false,
    href: string,
    title: string,
) {
    const open = new state.Token('link_open', 'a', 1);
    const close = new state.Token('link_close', 'a', -1);

    if (setId) {
        open.attrSet('id', id);
    }
    open.attrSet('href', href + '#' + id);
    open.attrSet('class', 'yfm-anchor yfm-clipboard-anchor');
    open.attrSet('aria-hidden', 'true');

    // SEO: render invisible heading title because link must have text content.
    const hiddenDesc = new state.Token('anchor_hidden_desc', '', 0);

    hiddenDesc.content = title;

    return [open, hiddenDesc, close];
}

export interface Options {
    leftDelimiter?: string;
    rightDelimiter?: string;
    extractTitle?: boolean;
    supportGithubAnchors?: boolean;
    disableCommonAnchors?: boolean;
    useCommonAnchorButtons?: boolean;
    transformLink: (v: string) => string;
    getPublicPath?: (options: Options, v?: string) => string;
}

function isPageHeading(token: Token): boolean {
    return token.type === 'heading_open' && !isFootnoteBody(token);
}

/**
 * Bind existing feature diagnostics to an execution-host path formatter.
 * @param formatPath - Original terminal or plain browser formatting.
 * @returns The unchanged feature callback.
 */
export function createAnchorsPlugin(formatPath: (path: string) => string) {
    const index: MarkdownItPluginCb<Options> = (md, options) => {
        const {
            extractTitle,
            path,
            log,
            supportGithubAnchors,
            getPublicPath,
            disableCommonAnchors,
            useCommonAnchorButtons,
            lang,
            isLintRun,
        } = options;

        const titlesBeforeAttrs = new WeakMap<Token, string>();
        const captureHeadingTitles = (state: StateCore) => {
            state.tokens.forEach((token, tokenIndex) => {
                if (token.type === 'heading_open' && !isFootnoteBody(token)) {
                    titlesBeforeAttrs.set(token, headingInfo(state.tokens, tokenIndex).title);
                }
            });
        };
        const markEmptyShorthandIds = (state: StateCore) => {
            state.tokens.forEach((token, tokenIndex) => {
                if (token.type !== 'heading_open' || isFootnoteBody(token)) {
                    return;
                }
                const children = state.tokens[tokenIndex + 1].children;
                const last = children?.[children.length - 1];
                if (
                    last?.type === 'text' &&
                    hasEmptyShorthandId(last.content, options.leftDelimiter, options.rightDelimiter)
                ) {
                    token.attrSet('YFM024', 'true');
                }
            });
        };
        const getSlugTitle = (token: Token, visibleTitle: string) => {
            if (String(token.attrGet('id') ?? '')) {
                return visibleTitle;
            }
            return titlesBeforeAttrs.get(token) ?? visibleTitle;
        };

        const createAnchorTokens = useCommonAnchorButtons
            ? createAnchorButtonTokens
            : createAnchorLinkTokens;

        const plugin = (state: StateCore) => {
            /* Do not use the plugin if it is included in the file */
            if (state.env.includes && state.env.includes.length) {
                return;
            }

            const href = getPublicPath ? getPublicPath(options, state.env.path) : '';

            const ids: Record<string, number> = {};
            const tokens = state.tokens;
            const titleIndex = extractTitle ? findTitleIndex(tokens) : -1;
            const linkTitle = isLinkTitleEnv(state.env);
            let i = 0;
            const slugger = new GithubSlugger();

            while (i < tokens.length) {
                const token = tokens[i];
                const isHeading = isPageHeading(token);

                if (isHeading) {
                    const inlineToken = tokens[i + 1];
                    const {title, customIds, extractH1} = prepareHeading(
                        tokens,
                        i,
                        extractTitle,
                        linkTitle || i === titleIndex,
                    );
                    let id = String(token.attrGet('id') ?? '');
                    let ghId: string;

                    if (!title) {
                        log.warn(`Header without title${path ? ` in ${formatPath(path)}` : ''}`);
                    }

                    if (extractH1) {
                        if (customIds) token.attrSet('id', customIds[0]);
                        i += 3;
                        continue;
                    }

                    if (customIds) {
                        id = customIds[0];
                    } else {
                        // Preserve existing automatic URLs when includes ran before attributes.
                        const slugTitle = getSlugTitle(token, title);
                        id ||= slugify(slugTitle, {
                            lower: true,
                            remove: /[^\w\s$_\-,;=/]+/g,
                        });
                        if (isLintRun && !id) {
                            token.attrSet('YFM021', 'true');
                        }
                        ghId = slugger.slug(slugTitle);
                    }

                    token.attrSet('id', id);

                    if (ids[id]) { const baseId = id;
                        while (ids[id = baseId + ids[baseId]++]) {} ids[id] = 1;
                        token.attrSet('id', id);
                    } else {
                        ids[id] = 1;
                    }

                    const allAnchorIds = customIds ? [id, ...customIds.slice(1)] : [id];
                    const anchorTitle = useCommonAnchorButtons
                        ? ANCHOR_TITLES[lang]
                        : removeCustomId(title).replace(/`/g, '').trim();

                    allAnchorIds.forEach((customId) => {
                        const setId = id !== customId;
                        if (!disableCommonAnchors) {
                            const linkTokens = createAnchorTokens(
                                state,
                                customId,
                                setId,
                                href,
                                anchorTitle,
                            );
                            inlineToken.children?.unshift(...linkTokens);
                        }

                        if (supportGithubAnchors) {
                            const ghLinkTokens = createAnchorTokens(
                                state,
                                ghId,
                                true,
                                href,
                                anchorTitle,
                            );
                            inlineToken.children?.unshift(...ghLinkTokens);
                        }
                    });

                    i += 3;
                    continue;
                }

                i++;
            }
        };

        const insertOptionalRule = (
            position: 'before' | 'after',
            reference: string,
            ruleName: string,
            rule: (state: StateCore) => void,
        ) => {
            try {
                md.core.ruler[position](reference, ruleName, rule);
                return true;
            } catch {
                // Optional plugins need not register the reference rule.
                return false;
            }
        };

        const hasAttributes = insertOptionalRule('after', 'curly_attributes', 'anchors', plugin);
        if (hasAttributes) {
            insertOptionalRule('after', 'includes', 'capture_heading_titles', captureHeadingTitles);
        } else if (!insertOptionalRule('after', 'includes', 'anchors', plugin)) {
            md.core.ruler.push('anchors', plugin);
        }
        if (isLintRun && hasAttributes) {
            insertOptionalRule(
                'before',
                'curly_attributes',
                'lint_custom_heading_ids',
                markEmptyShorthandIds,
            );
        }

        const {escapeHtml} = md.utils;

        md.renderer.rules.anchor_hidden_desc = function (tokens, tokenIndex) {
            return (
                '<span class="visually-hidden" data-no-index="true">' +
                escapeHtml(tokens[tokenIndex].content) +
                '</span>'
            );
        };
    };

    return index;
}

function prepareHeading(
    tokens: Token[],
    index: number,
    extractTitle: boolean | undefined,
    forTitle: boolean,
) {
    const inline = tokens[index + 1];
    const customIds = getCustomIds(inline.content);
    const title = getAnchorTitle(inline);
    const level = Number.parseInt(tokens[index].tag.slice(1), 10);
    const extractH1 = level < 2 && extractTitle;
    if (!customIds || forTitle) trimHeadingWhitespace(inline);

    if (customIds || extractH1) {
        const rawTitle = removeCustomId(inline.content);
        if (customIds && !forTitle) {
            removeCustomIds(inline);
        } else {
            // Extracted titles and link labels keep their original whitespace rules.
            inline.children?.forEach((child) => {
                child.content = removeCustomId(child.content, false);
            });
            trimHeadingWhitespace(inline);
        }
        // Raw content supplies page titles. Children keep the spaces used for display.
        inline.content = rawTitle;
    }
    return {title, customIds, extractH1};
}

function getAnchorTitle(inline: Token) {
    const children = inline.children ?? [];
    let title = '';
    for (const [index, child] of children.entries()) {
        if (child.type === 'text_special') {
            title += child.content;
        } else if (child.type === 'text') {
            let text = child.content;
            if (index === 0) text = text.trimStart();
            if (index === children.length - 1) text = text.trimEnd();
            title += text;
        }
    }
    return title || inline.content;
}
