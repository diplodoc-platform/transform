import type {Token} from 'markdown-it' with {'resolution-mode': 'import'};

/**
 * Read the text tokens used for heading titles.
 * @param inlineToken - Inline content of a heading.
 * @param trimTextBoundaries - Apply historical whitespace handling for fragment URLs.
 * @returns Heading title or the raw inline content if the text is empty.
 */
export function getHeadingTitle(inlineToken: Token, trimTextBoundaries = false) {
    let title = '',
        i = 0;
    while (inlineToken.children && i < inlineToken.children.length) {
        const token = inlineToken.children[i];

        if (token.type === 'text' || token.type === 'text_special') {
            let text = token.content;
            if (trimTextBoundaries && token.type === 'text') {
                if (i === 0) {
                    text = text.trimStart();
                }
                if (i === inlineToken.children.length - 1) {
                    text = text.trimEnd();
                }
            }
            title += text;
        }

        i++;
    }

    return title || inlineToken.content;
}
