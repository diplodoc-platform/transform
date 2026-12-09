import type {Token} from 'markdown-it' with {'resolution-mode': 'import'};

const htmlComment = /^(?:\s*<!--[\s\S]*?-->\s*)+$/;

function isHtmlComment(token: Token) {
    return token.type === 'html_block' && htmlComment.test(token.content);
}

/**
 * Find the page title after any leading HTML comments.
 * @param tokens - Document block tokens.
 * @returns The H1 index, or -1 if the first content block is not an H1.
 */
export function findTitleIndex(tokens: Token[]) {
    const index = tokens.findIndex((token) => !isHtmlComment(token));
    const token = tokens[index];
    return token?.type === 'heading_open' && token.tag === 'h1' ? index : -1;
}

export default function extractTitle(tokens: Token[]) {
    let title = '',
        contentTokens = tokens,
        titleTokens: Token[] = [];

    if (Array.isArray(tokens) && tokens.length > 0) {
        const titleIndex = findTitleIndex(tokens);
        if (titleIndex !== -1) {
            titleTokens = tokens[titleIndex + 1].children || [];
            title = tokens[titleIndex + 1].content;
            // cut out "heading_open", "inline" and "heading_close" tokens
            contentTokens = [...tokens.slice(0, titleIndex), ...tokens.slice(titleIndex + 3)];
        }
    }

    return {
        titleTokens,
        title,
        tokens: contentTokens,
    };
}
