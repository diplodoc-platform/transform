import initMarkdownIt from '@local/transform/md';
import transform from '@local/transform/index';

function generateHTML(input: string) {
    try {
        return transform(input).result.html;
    } catch (e) {
        // eslint-disable-next-line no-console
        console.error(e);

        return '';
    }
}

function generateTokens(input: string) {
    const {parse} = initMarkdownIt({});

    try {
        const tokens = parse(input);

        return tokens?.length ? JSON.stringify(tokens, null, 4) : '';
    } catch (e) {
        // eslint-disable-next-line no-console
        console.error(e);

        return '';
    }
}

export {generateHTML, generateTokens};
export default {generateHTML, generateTokens};
