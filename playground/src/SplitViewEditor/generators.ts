import type {MarkdownIt, ParsedDocument} from '@local/transform/shared-types';
import type Renderer from 'markdown-it/lib/renderer';

import {MarkdownRenderer} from '@diplodoc/markdown-it-markdown-renderer';
import RendererToken from 'markdown-it/lib/token.js';
import sup from 'markdown-it-sup';

import meta from '@local/transform/plugins/meta';
import cut from '@local/transform/plugins/cut';
import checkbox from '@local/transform/plugins/checkbox';
import anchors from '@local/transform/plugins/anchors';
import monospace from '@local/transform/plugins/monospace';
import imsize from '@local/transform/plugins/imsize';
import file from '@local/transform/plugins/file';
import includes from '@local/transform/plugins/includes';
import tabs from '@local/transform/plugins/tabs';
import video from '@local/transform/plugins/video';
import table from '@local/transform/plugins/table';
import notes from '@local/transform/plugins/notes';
import initMarkdownIt from '@local/transform/md';
import transform from '@local/transform/index';

// The Markdown renderer consumes v13 tokens with string attributes, including inline children.
function toRendererToken(token: ParsedDocument['tokens'][number]): RendererToken {
    const result = new RendererToken(token.type, token.tag, token.nesting);
    Object.assign(result, token);
    result.attrs = token.attrs?.map(([name, value]) => [name, String(value)]) ?? null;
    result.children = token.children?.map(toRendererToken) ?? null;

    return result;
}

function preserveMarkdownSource(md: MarkdownIt) {
    md.disable(['escape', 'entity']);
    md.normalizeLink = (link) => link;
}

function generateMD(input: string) {
    const parser = initMarkdownIt({
        lang: 'en',
        path: '',
        allowHTML: true,
        breaks: false,
        enableMarkdownAttrs: false,
        preprocessors: [],
        plugins: [
            meta,
            notes,
            cut,
            sup,
            checkbox,
            anchors,
            monospace,
            imsize,
            file,
            includes,
            tabs,
            video,
            table,
            preserveMarkdownSource,
        ],
    });
    const renderer: Renderer = new MarkdownRenderer();

    const renderCell = renderer.rules.yfm_td_open;
    if (!renderCell) {
        throw new Error('Markdown renderer must provide a YFM table cell rule');
    }
    renderer.rules.yfm_td_open = function (tokens, index, ...args) {
        const attributes = ['bg', 'align']
            .map((name) => {
                const value = tokens[index].attrGet(`data-${name}`);
                return value ? `${name}="${value}"` : '';
            })
            .filter(Boolean);
        const opening = renderCell.call(this, tokens, index, ...args);
        return attributes.length ? opening.replace(/^\|/, `|::{${attributes.join(' ')}}`) : opening;
    };

    try {
        const {tokens, env} = parser.parseDocument(input);
        const rendererEnv = {...env, source: input.split('\n')};

        return renderer.render(tokens.map(toRendererToken), {html: true}, rendererEnv);
    } catch (e) {
        // eslint-disable-next-line no-console
        console.error(e);

        return '';
    }
}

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

export {generateHTML, generateMD, generateTokens};
export default {generateHTML, generateMD, generateTokens};
