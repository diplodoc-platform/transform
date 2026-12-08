//
// Utils for working with custom ids in heading tokens
//

import type {Token} from 'markdown-it' with {'resolution-mode': 'import'};

import escapeRegExp from 'lodash/escapeRegExp';

import {removeCustomId} from '../../heading-id';

import {removeHeadingSeparator, stripTrailingSpaces} from './heading-separator';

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
    const body = content.trimEnd();
    const stripped = removeCustomId(body, false);
    if (stripped === body) {
        return content;
    }

    const prefix = stripTrailingSpaces(stripped);
    if (!prefix) {
        removePreviousSpaces?.();
    }
    return prefix + content.slice(body.length);
}
