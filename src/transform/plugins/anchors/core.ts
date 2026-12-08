import type {StateCore} from '../../typings';
import type {Token} from 'markdown-it' with {'resolution-mode': 'import'};
import type {MarkdownItPluginCb} from '../typings';

import GithubSlugger from 'github-slugger';
import slugify from 'slugify';

import {isLinkTitleEnv} from '../../document-context-core';
import {findTitleIndex} from '../../title';
import {headingInfo} from '../../utils';
import {isFootnoteBody} from '../../footnote-data';

import {ANCHOR_TITLES} from './constants';
import {cleanHeadingText, getAnchorTitle} from './heading-text';
import {
    getCustomIds,
    hasEmptyShorthandId,
    removeCustomId,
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

        const lengthsBeforeAttrs = new WeakMap<Token, number>();
        const titlesBeforeAttrs = new WeakMap<Token, string>();
        const captureHeadingTitles = (state: StateCore) => {
            state.tokens.forEach((token, index) => {
                if (isPageHeading(token)) {
                    titlesBeforeAttrs.set(token, headingInfo(state.tokens, index).title);
                }
            });
        };
        const captureAttributeSuffixes = onHeading((_token, inline) => {
            const last = inline.children?.at(-1);
            if (last?.type === 'text' && last.content.endsWith(options.rightDelimiter ?? '}')) {
                lengthsBeforeAttrs.set(last, last.content.length);
            }
        });
        const markParsedSuffix = onHeading((_token, inline) => {
            const last = inline.children?.at(-1);
            if (last && last.content.length < (lengthsBeforeAttrs.get(last) ?? 0)) {
                inline.meta ??= {};
                inline.meta.parsedHeadingSuffix = true;
            }
        });
        const markEmptyShorthandIds = onHeading((token, inline) => {
            const last = inline.children?.at(-1);
            if (
                last?.type === 'text' &&
                hasEmptyShorthandId(last.content, options.leftDelimiter, options.rightDelimiter)
            ) {
                token.attrSet('YFM024', 'true');
            }
        });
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
            if (state.env.includes?.length) {
                return;
            }

            const href = getPublicPath ? getPublicPath(options, state.env.path) : '';

            const ids: Record<string, number> = {};
            const tokens = state.tokens;
            const linkTitle = isLinkTitleEnv(state.env);
            const titleIndex = extractTitle ? findTitleIndex(tokens) : -1;
            let i = 0;
            const slugger = new GithubSlugger();

            while (i < tokens.length) {
                const token = tokens[i];
                const isHeading = isPageHeading(token);

                if (isHeading) {
                    const inlineToken = tokens[i + 1];
                    const title = getAnchorTitle(inlineToken);

                    if (!title) {
                        log.warn(`Header without title${path ? ` in ${formatPath(path)}` : ''}`);
                    }

                    const extractH1 = token.tag === 'h1' && extractTitle;
                    const customIds = updateHeadingText(
                        inlineToken,
                        extractH1,
                        linkTitle || i === titleIndex,
                    );
                    if (customIds) token.attrSet('id', customIds[0]);
                    if (extractH1) {
                        i += 3;
                        continue;
                    }

                    let id = String(token.attrGet('id') ?? '');
                    let ghId: string;
                    if (!customIds) {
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

                    if (ids[id]) {
                        id = id + ids[id]++;
                        token.attrSet('id', id);
                    } else {
                        ids[id] = 1;
                    }

                    const allAnchorIds = customIds ? customIds : [id];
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
            md.core.ruler.after('curly_attributes', 'mark_parsed_heading_suffix', markParsedSuffix);
            md.core.ruler.before(
                'curly_attributes',
                'capture_heading_suffixes',
                captureAttributeSuffixes,
            );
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

function updateHeadingText(inline: Token, extractH1: boolean | undefined, forTitle: boolean) {
    const ids = getCustomIds(inline.content);
    const stripIds = Boolean(ids || extractH1);
    if (stripIds) inline.content = removeCustomId(inline.content);
    if (forTitle) {
        if (stripIds) {
            inline.children?.forEach((child) => {
                child.content = removeCustomId(child.content, false);
            });
        }
        trimHeadingWhitespace(inline);
    } else {
        cleanHeadingText(inline, stripIds);
    }
    return ids;
}

function onHeading(visit: (heading: Token, inline: Token) => void) {
    return (state: StateCore) => {
        state.tokens.forEach((token, index) => {
            if (isPageHeading(token)) visit(token, state.tokens[index + 1]);
        });
    };
}
