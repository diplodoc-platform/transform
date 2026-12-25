import type {StateBlock, StateCore, StateInline} from '../typings';
import type {MarkdownItPluginCb} from './typings';

const MARKER = /^<!--[ \t]*diplodoc:svg[ \t][^\r\n]*?-->(?=<svg\b)/;
const TOKEN_NAME = 'inline_svg_marker';

type MarkerRange = {start: number; end: number; alt?: string};

/** Alt text carried by the CLI marker, e.g. `![alt](image.svg)` -> `alt`. */
function parseMarkerAlt(marker: string): string | undefined {
    const start = marker.indexOf('![');
    const end = start === -1 ? -1 : marker.indexOf(']', start + 2);
    const alt = start === -1 || end === -1 ? '' : marker.slice(start + 2, end).trim();

    return alt || undefined;
}

function escapeHtmlText(text: string): string {
    return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/**
 * Adds accessibility attributes to the `<svg>` opening tag starting at `svgStart`:
 * `role="img"` and a `<title>` with the alt text, unless the SVG already has them.
 */
function injectSvgA11y(src: string, svgStart: number, alt: string): string {
    const tagEnd = src.indexOf('>', svgStart);

    if (tagEnd === -1) {
        return src;
    }

    const openingTag = src.slice(svgStart, tagEnd + 1);

    if (
        !openingTag.startsWith('<svg ') &&
        !openingTag.startsWith('<svg>') &&
        !openingTag.startsWith('<svg/')
    ) {
        return src;
    }

    let result = src;
    let shift = 0;

    if (openingTag.indexOf(' role=') === -1) {
        result = result.slice(0, tagEnd) + ' role="img"' + result.slice(tagEnd);
        shift += ' role="img"'.length;
    }

    const afterTag = tagEnd + 1 + shift;

    if (!openingTag.endsWith('/>')) {
        const closeIndex = result.indexOf('</svg>', afterTag);
        const inner =
            closeIndex === -1 ? result.slice(afterTag) : result.slice(afterTag, closeIndex);

        if (inner.indexOf('<title') === -1) {
            result =
                result.slice(0, afterTag) +
                '<title>' +
                escapeHtmlText(alt) +
                '</title>' +
                result.slice(afterTag);
        }
    }

    return result;
}

const inlineSvgMarker: MarkdownItPluginCb = (md) => {
    md.block.ruler.before(
        'html_block',
        TOKEN_NAME,
        (state: StateBlock, startLine: number) => {
            const start = state.bMarks[startLine] + state.tShift[startLine];
            const content = state.src.slice(start, state.eMarks[startLine]);
            const marker = MARKER.exec(content)?.[0];

            if (marker) {
                const alt = parseMarkerAlt(marker);
                const svgStart = start + marker.length;
                const src =
                    state.src.slice(0, start) +
                    ' '.repeat(marker.length) +
                    state.src.slice(svgStart);

                state.src = alt ? injectSvgA11y(src, svgStart, alt) : src;
            }

            return false;
        },
        {alt: ['paragraph', 'reference', 'blockquote']},
    );

    md.inline.ruler.before('html_inline', TOKEN_NAME, (state: StateInline) => {
        const content = state.src.slice(state.pos);
        const marker = MARKER.exec(content)?.[0];

        if (!marker) {
            return false;
        }

        const token = state.push(TOKEN_NAME, '', 0);
        token.meta = {
            start: state.pos,
            end: state.pos + marker.length,
            alt: parseMarkerAlt(marker),
        } satisfies MarkerRange;

        state.pos += marker.length;

        return true;
    });

    md.core.ruler.after('inline', `${TOKEN_NAME}_cleanup`, (state: StateCore) => {
        state.tokens.forEach((token) => {
            if (token.type !== 'inline' || !token.children) {
                return;
            }

            for (let index = token.children.length - 1; index >= 0; index--) {
                const marker = token.children[index];

                if (marker.type !== TOKEN_NAME) {
                    continue;
                }

                const {start, end, alt} = marker.meta as MarkerRange;

                token.content = token.content.slice(0, start) + token.content.slice(end);
                token.children.splice(index, 1);

                if (!alt) {
                    continue;
                }

                const svgToken = token.children[index];

                if (svgToken?.type !== 'html_inline' || !svgToken.content.startsWith('<svg')) {
                    continue;
                }

                if (svgToken.content.indexOf(' role=') === -1) {
                    svgToken.content = svgToken.content.replace(/<svg/, '<svg role="img"');
                }

                if (svgToken.content.endsWith('/>')) {
                    continue;
                }

                let hasTitle = false;

                for (let next = index + 1; next < token.children.length; next++) {
                    const sibling = token.children[next];

                    if (sibling.type !== 'html_inline') {
                        continue;
                    }

                    if (
                        sibling.content.startsWith('</svg') ||
                        sibling.content.startsWith('<svg')
                    ) {
                        break;
                    }

                    if (sibling.content.startsWith('<title')) {
                        hasTitle = true;
                        break;
                    }
                }

                if (!hasTitle) {
                    svgToken.content = svgToken.content.replace(
                        /(<svg[^>]*[^/]>)/,
                        (tag) => `${tag}<title>${escapeHtmlText(alt)}</title>`,
                    );
                }
            }
        });
    });
};

export default inlineSvgMarker;
