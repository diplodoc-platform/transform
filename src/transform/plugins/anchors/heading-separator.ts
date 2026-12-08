import type {Token} from 'markdown-it' with {'resolution-mode': 'import'};

/**
 * Remove a separator even when character references split spaces across tokens.
 * @param children - Inline children of a heading.
 * @param index - Last token before the consumed attribute.
 * @returns Nothing; the affected text tokens are updated in place.
 */
export function removeHeadingSeparator(children: Token[], index: number) {
    for (let i = index; i >= 0; i--) {
        const child = children[i];
        if (child.type !== 'text' && child.type !== 'text_special') {
            break;
        }
        child.content = stripTrailingSpaces(child.content);
        if (child.content) {
            break;
        }
    }
}

export function stripTrailingSpaces(text: string) {
    let end = text.length;
    while (end > 0 && text[end - 1] === ' ') {
        end--;
    }
    return text.slice(0, end);
}
