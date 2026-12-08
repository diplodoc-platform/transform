import type {Token} from 'markdown-it' with {'resolution-mode': 'import'};

export function getHeadingTitle(inline: Token, forAnchor = false) {
    const children = inline.children || [];
    let title = '';
    for (let i = 0; i < children.length; i++) {
        const {type, content} = children[i];
        if (type !== 'text' && type !== 'text_special') continue;
        const trim = forAnchor && type === 'text';
        const text = trim && i === 0 ? content.trimStart() : content;
        title += trim && i === children.length - 1 ? text.trimEnd() : text;
    }
    return title || inline.content;
}

// Character references can split one separator across several text tokens.
export function removeHeadingSeparator(children: Token[], index: number) {
    for (let i = index; i >= 0; i--) {
        const child = children[i];
        if (child.type !== 'text' && child.type !== 'text_special') break;
        child.content = child.content.slice(0, beforeSpaces(child.content, child.content.length));
        if (child.content) break;
    }
}

export function beforeSpaces(text: string, end: number) {
    while (end > 0 && text[end - 1] === ' ') end--;
    return end;
}
