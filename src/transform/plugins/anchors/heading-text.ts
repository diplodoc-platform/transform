import type {Token} from 'markdown-it' with {'resolution-mode': 'import'};

import {CUSTOM_ID_EXCEPTION, CUSTOM_ID_REGEXP, removeCustomId} from '../../heading-id';

export function getAnchorTitle(inline: Token) {
    const children = inline.children || [];
    let title = '';
    for (let i = 0; i < children.length; i++) {
        const {type, content} = children[i];
        if (type !== 'text' && type !== 'text_special') continue;
        let text = content;
        if (type === 'text') {
            if (i === 0) text = text.trimStart();
            if (i === children.length - 1) text = text.trimEnd();
        }
        title += text;
    }
    return title || inline.content;
}

export function cleanHeadingText(inline: Token, hasIds: boolean) {
    let removeSpaces = Boolean(inline.meta?.parsedHeadingSuffix);
    if (!removeSpaces && !hasIds) return;

    const children = inline.children || [];
    let terminal = true;
    for (let i = children.length - 1; i >= 0; i--) {
        const child = children[i];
        const text = child.type === 'text' || child.type === 'text_special';
        if (removeSpaces && text) {
            child.content = child.content.slice(
                0,
                beforeSpaces(child.content, child.content.length),
            );
        }
        removeSpaces = removeSpaces && text && !child.content;
        if (hasIds) {
            if (terminal && child.type === 'text') {
                const stripped = removeTerminalIds(child.content);
                child.content = stripped.content;
                removeSpaces ||= stripped.startsWithId;
            } else {
                child.content = removeCustomId(child.content, false);
            }
        }
        if (!text || child.content.trim()) terminal = false;
    }
}

export function removeTerminalIds(content: string) {
    if (!content.includes('{')) return {content, startsWithId: false};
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
    const prefix = content.slice(0, end);
    return {
        content: (remaining ? removeCustomId(prefix, false) : prefix) + suffix,
        startsWithId: end === 0,
    };
}

function beforeSpaces(content: string, end: number) {
    while (end > 0 && content[end - 1] === ' ') end--;
    return end;
}
