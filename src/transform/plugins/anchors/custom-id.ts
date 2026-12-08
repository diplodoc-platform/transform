//
// Utils for working with custom ids in heading tokens
//

import type {Token} from 'markdown-it' with {'resolution-mode': 'import'};

import escapeRegExp from 'lodash/escapeRegExp';

import {CUSTOM_ID_EXCEPTION, CUSTOM_ID_REGEXP, removeCustomId} from '../../heading-id';

import {beforeSpaces, removeHeadingSeparator} from './heading-text';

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

export const removeCustomIds = (token: Token) => {
    const children = token.children || [];
    token.content = removeTerminalIds(token.content);
    let atEnd = true;
    for (let i = children.length - 1; i >= 0; i--) {
        const child = children[i];
        if (atEnd && child.type === 'text') {
            child.content = removeTerminalIds(child.content, () =>
                removeHeadingSeparator(children, i - 1),
            );
        } else {
            child.content = removeCustomId(child.content, false);
        }
        if ((child.type !== 'text' && child.type !== 'text_special') || child.content.trim()) {
            atEnd = false;
        }
    }
};

function removeTerminalIds(content: string, removePreviousSpaces?: () => void) {
    if (!content.includes('{')) return content;
    let end = content.length;
    let suffix = '';
    const matches = Array.from(content.matchAll(CUSTOM_ID_REGEXP));
    let remaining = matches.length;
    // In "Title {#one}\u00a0 {#two}", keep the NBSP between the IDs.
    while (remaining) {
        const match = matches[remaining - 1];
        const after = content.slice(match.index + match[0].length, end);
        if (after.trim() || match[0] === CUSTOM_ID_EXCEPTION) break;
        suffix = after + suffix;
        end = beforeSpaces(content, match.index);
        remaining--;
    }
    if (end === 0) removePreviousSpaces?.();
    const prefix = content.slice(0, end);
    return (remaining ? removeCustomId(prefix, false) : prefix) + suffix;
}
