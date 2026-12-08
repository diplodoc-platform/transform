//
// Utils for working with custom ids in heading tokens
//

import type {Token} from 'markdown-it' with {'resolution-mode': 'import'};

import escapeRegExp from 'lodash/escapeRegExp';

import {removeCustomId} from '../../heading-id';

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
 * Trim heading boundaries while preserving author-supplied non-breaking spaces.
 * @param token - The heading inline token.
 * @returns Nothing; only boundary text tokens are updated.
 */
export const trimHeadingWhitespace = (token: Token) => {
    const children = token.children || [];
    const first = children[0];
    const last = children[children.length - 1];
    if (first?.type === 'text') {
        first.content = first.content.replace(/^[^\S\u00a0]+/u, '');
    }
    if (last?.type === 'text') {
        const text = last.content;
        const end = Math.max(text.trimEnd().length, text.lastIndexOf('\u00a0') + 1);
        last.content = text.slice(0, end);
    }
};

export const removeCustomIds = (token: Token) => {
    token.content = removeCustomId(token.content);
    token.children?.forEach((child) => {
        child.content = removeCustomId(child.content, false);
    });
    trimHeadingWhitespace(token);
};
