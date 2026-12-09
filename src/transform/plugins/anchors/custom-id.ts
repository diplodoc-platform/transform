//
// Utils for working with custom ids in heading tokens
//

import type {Token} from 'markdown-it' with {'resolution-mode': 'import'};

import escapeRegExp from 'lodash/escapeRegExp';

import {CUSTOM_ID_EXCEPTION, CUSTOM_ID_REGEXP, removeCustomId} from '../../heading-id';

export {
    CUSTOM_ID_REGEXP,
    CUSTOM_ID_EXCEPTION,
    getCustomIds,
    removeCustomId,
} from '../../heading-id';

/**
 * Detect empty shorthand IDs in terminal attributes using the parser's space separator.
 * @param content - The final text token before attributes are parsed.
 * @param left - Opening attribute delimiter.
 * @param right - Closing attribute delimiter.
 * @returns Whether a shorthand ID block contains an empty ID.
 */
export const hasEmptyShorthandId = (content: string, left = '{', right = '}') => {
    const open = escapeRegExp(left);
    const close = escapeRegExp(right);
    const block = new RegExp(`${open}((?:[^"${open}${close}]|"[^"]*")*)${close}\\s*$`);
    const match = content.match(block);
    if (!match) {
        return false;
    }

    const attributes: string[] = match[1].match(/(?:[^ "]+|"[^"]*")+/g) || [];
    return attributes.includes('#');
};

/**
 * Remove boundary whitespace left by attributes, not spaces inside inline markup.
 * @param token - The heading inline token.
 * @returns Nothing; only boundary text tokens are updated.
 */
export const trimHeadingWhitespace = (token: Token) => {
    const children = token.children || [];
    const first = children[0];
    const last = children[children.length - 1];
    if (first?.type === 'text') {
        first.content = first.content.trimStart();
    }
    if (last?.type === 'text') {
        last.content = last.content.trimEnd();
    }
};

const customIdPattern = new RegExp(CUSTOM_ID_REGEXP);
const terminalId = new RegExp(CUSTOM_ID_REGEXP.source + '$');

// markdown-editor uses this to parse headings. Coordinate behavior changes with the markdown-editor maintainers.
export const removeCustomIds = (token: Token) => {
    const source = token.content;
    token.content = stripIds(source, {terminal: true, stripSpaces: false});

    // markdown-it-attrs can consume the last ID before anchors sees the children.
    const lastId = source.match(terminalId)?.[0];
    const tail = {terminal: true, stripSpaces: Boolean(lastId && lastId !== CUSTOM_ID_EXCEPTION)};
    const children = token.children ?? [];
    for (let i = children.length - 1; i >= 0; i--) {
        const child = children[i];
        if (child.type !== 'text' && child.type !== 'text_special') {
            tail.terminal = false;
            continue;
        }
        child.content = tail.terminal
            ? stripIds(child.content, tail)
            : removeCustomId(child.content, false);
    }
};

// Walk backwards so only spaces directly before a trailing ID are removed.
function stripIds(content: string, tail: {terminal: boolean; stripSpaces: boolean}) {
    let end = content.length;
    let suffix = '';
    for (const match of Array.from(content.matchAll(customIdPattern)).reverse()) {
        if (match[0] === CUSTOM_ID_EXCEPTION) continue;
        suffix = keepText(match.index + match[0].length) + suffix;
        tail.stripSpaces = tail.terminal;
        end = match.index;
    }
    return keepText(0) + suffix;

    function keepText(start: number) {
        if (tail.stripSpaces) {
            while (end > start && content[end - 1] === ' ') end--;
        }
        const text = content.slice(start, end);
        if (text) tail.stripSpaces = false;
        if (text.trim()) tail.terminal = false;
        return text;
    }
}
