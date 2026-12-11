import type {Token} from 'markdown-it' with {'resolution-mode': 'import'};
import type {MarkdownItPluginOpts} from '../typings';
import type {ImageOptions, MarkdownIt, StateCore} from '../../typings';
import type {IDGenerator} from '../utils';
import type {PluginConfig} from '../../svgo';
import type {DeprecationDescriptor} from '../../deprecation';
import type {SvgInlineOptions} from './options';

import {join, sep} from 'path';
import {bold} from 'chalk';
import {readFileSync} from 'fs';

import {initializeDocumentField} from '../../document-context';
import {isFileExists, resolveRelativePath} from '../../utilsFS';
import {filterTokens, getSrcTokenAttr, isExternalHref} from '../../utils';
import {generateID as globalGenerateID} from '../utils';
import {optimize} from '../../svgo';
import {getInvocationLogger} from '../../diagnostic-context';
import {createDeprecationReporter} from '../../deprecation';

import {normalizeSvgInline} from './options';

const INLINE_SVG_DEPRECATION: DeprecationDescriptor = {
    code: 'TRANSFORM_INLINE_SVG',
    feature: 'The inlineSvg option',
    replacement: 'svgInline.enabled',
    removal: {version: '6.0.0'},
};

const SVG_ENTITY_LIMIT_HINT =
    'To inline this SVG, set svgMaxEntityCount in Transform or content.svgMaxEntityCount / --svg-max-entity-count in CLI.';

function isSvgEntityLimitError(error: unknown): error is Error {
    return (
        error instanceof Error &&
        error.name === 'SvgoParserError' &&
        error.message.includes('Parsed entity count exceeds max entity count')
    );
}

const sanitizeAttribute = (value: string): string => value.replace(/(\d*[%a-z]{0,5}).*/gi, '$1');
const sanitizeHTMLAttr = (value: string): string => {
    return value
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
};

/** Alt text of an image token, as plain text without markdown markup. */
function getImageAlt(image: Token): string {
    const childrenText = (image.children ?? []).map((child) => child.content).join('');

    return childrenText || image.content;
}

type ImageOpts = Partial<MarkdownItPluginOpts> &
    Pick<MarkdownItPluginOpts, 'path' | 'log'> & {
        assetsPublicPath?: string;
    };

function replaceImageSrc(
    state: StateCore,
    currentPath: string,
    path: string,
    imgSrc: string,
    {assetsPublicPath = sep, root = '', log}: ImageOpts,
) {
    if (isFileExists(path)) {
        state.env.assets?.push(imgSrc);
    } else {
        log.error(`Asset not found: ${bold(imgSrc)} in ${bold(currentPath)}`);
    }

    const relativeToRoot = path.replace(root + sep, '');
    const publicSrc = join(assetsPublicPath, relativeToRoot);
    // Normalize path separators to forward slashes for cross-platform compatibility
    return publicSrc.replace(/\\/g, '/');
}

interface SVGOpts {
    notFoundCb?: (s: string) => void;
}

function getSvgContent(
    file: string,
    from: string,
    {rawContent, notFoundCb, log, root = ''}: Opts & {rawContent: (path: string) => string},
) {
    try {
        const content = rawContent(file);

        if (!content || typeof content !== 'string') {
            return null;
        }

        return content;
    } catch {
        const path = file.replace(root, '');
        // Normalize path separators to forward slashes for cross-platform compatibility
        const normalizedPath = path.replace(/\\/g, '/');
        log.error(`SVG ${normalizedPath} from ${from} not found`);

        try {
            if (notFoundCb) {
                notFoundCb(normalizedPath);
            }
        } catch {
            // notFoundCb may throw in some backends (e.g. memcache)
            // to signal that the file needs to be fetched
        }

        return null;
    }
}

type Opts = SVGOpts &
    ImageOpts & {
        rawContent?: (path: string) => string;
        calcPath?: (root: string, path: string) => string;
        replaceImageSrc?: (
            state: StateCore,
            currentPath: string,
            path: string,
            imgSrc: string,
            opts: ImageOpts,
        ) => string;
    };

function shouldBeInlined(token: Token, opts: Required<SvgInlineOptions>) {
    if (!String(token.attrGet('src') ?? '').endsWith('.svg')) {
        return false;
    }

    const forceInlineSvg = token.attrGet('inline') === 'true';
    const shouldInlineSvg =
        forceInlineSvg || (token.attrGet('inline') !== 'false' && opts.enabled !== false);

    return shouldInlineSvg;
}

function isGalleryValid(value: string): boolean {
    return value === 'true' || value === 'false';
}

function resolveGallerySrcAttr(
    key: string,
    value: string,
    state: StateCore,
    from: string,
    calcPath: (root: string, path: string) => string,
    replaceImage: typeof replaceImageSrc,
    opts: ImageOpts,
): [string, string] | null {
    if (key !== 'gallery-src' && key !== 'data-gallery-src') {
        return null;
    }

    if (!value) {
        return null;
    }

    const galleryFile = calcPath(from, value);
    const processedSrc = replaceImage(state, from, galleryFile, value, opts);

    return ['data-gallery-src', processedSrc];
}

function collectDataAttrs(
    image: Token,
    state: StateCore,
    from: string,
    calcPath: (root: string, path: string) => string,
    replaceImage: typeof replaceImageSrc,
    opts: ImageOpts,
): Record<string, string> {
    const result: Record<string, string> = {};
    if (!image.attrs) {
        return result;
    }

    for (const [key, attr] of image.attrs) {
        const value = String(attr);
        if (key === 'gallery' && isGalleryValid(value)) {
            result['data-gallery'] = value;
            continue;
        }

        if (key === 'gallery-id' && value !== '') {
            result['data-gallery-id'] = value;
            continue;
        }

        const gallerySrc = resolveGallerySrcAttr(
            key,
            value,
            state,
            from,
            calcPath,
            replaceImage,
            opts,
        );

        if (gallerySrc) {
            result[gallerySrc[0]] = gallerySrc[1];
            continue;
        }

        if (
            key.startsWith('data-') &&
            key !== 'data-gallery-src' &&
            (key !== 'data-gallery-id' || attr !== '') &&
            (key !== 'data-gallery' || isGalleryValid(value))
        ) {
            result[key] = value;
        }
    }

    image.attrs = image.attrs.filter(
        ([key, attr]) =>
            key !== 'gallery' &&
            key !== 'gallery-id' &&
            key !== 'gallery-src' &&
            (key !== 'data-gallery' || isGalleryValid(String(attr))) &&
            (key !== 'data-gallery-id' || attr !== '') &&
            (key !== 'data-gallery-src' || attr !== ''),
    );

    if (result['data-gallery-id']) {
        result['data-gallery'] = 'true';
    }

    return result;
}

const getRawFile = (path: string) => {
    return readFileSync(path, 'utf8').toString();
};

const index = (md: MarkdownIt, opts: Opts) => {
    const {
        rawContent = getRawFile,
        calcPath = resolveRelativePath,
        replaceImageSrc: replaceImage = replaceImageSrc,
    } = opts;
    const svgInline = normalizeSvgInline(opts);
    const deprecations = opts.deprecations ?? createDeprecationReporter(opts);
    initializeDocumentField(md, 'assets');

    function processImageToken(
        image: Token,
        tokenIndex: number,
        childrenTokens: Token[],
        state: StateCore,
    ): void {
        if (image.attrGet('yfm_patched')) {
            return;
        }

        const imgSrc = getSrcTokenAttr(image);
        if (isExternalHref(imgSrc)) {
            return;
        }

        const from = state.env.path || opts.path;
        const dataAttrs = collectDataAttrs(image, state, from, calcPath, replaceImage, opts);
        const forceInlineSvg = image.attrGet('inline') === 'true';
        const imageOpts = {
            width: image.attrGet('width')?.toString(),
            height: image.attrGet('height')?.toString(),
            title: image.attrGet('title')?.toString(),
        alt: getImageAlt(image),
            dataAttrs,
        };

        const file = calcPath(from, imgSrc);

        if (shouldBeInlined(image, svgInline)) {
            const svgContent = getSvgContent(file, from, {...opts, rawContent});
            if (svgContent) {
                if (svgContent.length > svgInline.maxFileSize && !forceInlineSvg) {
                    image.attrSet(
                        'YFM011',
                        `Svg size: ${svgContent.length}; Config size: ${svgInline.maxFileSize}; Src: ${bold(file)}`,
                    );
                } else {
                    const inlinedSvg = replaceSvgContent(
                        svgContent,
                        {
                            ...imageOpts,
                            svgMaxEntityCount: opts.svgMaxEntityCount,
                            path: file,
                            log: opts.log,
                        },
                        opts.generateID,
                    );
                    if (inlinedSvg) {
                        const svgToken = new state.Token('image_svg', '', 0);
                        svgToken.attrSet('content', inlinedSvg);
                        childrenTokens[tokenIndex] = svgToken;
                    }
                }
            }
        }

        if (childrenTokens[tokenIndex].type === 'image') {
            image.attrSet('src', replaceImage(state, from, file, imgSrc, opts));
            image.attrSet('yfm_patched', '1');
            for (const [key, value] of Object.entries(dataAttrs)) {
                image.attrSet(key, value);
            }
        }
    }

    const plugin = (state: StateCore) => {
        if (opts.inlineSvg !== undefined && opts.deprecationWarnings !== false) {
            deprecations.warn(INLINE_SVG_DEPRECATION, {
                option: 'inlineSvg',
                ...(opts.path ? {location: {path: opts.path}} : {}),
            });
        }

        filterTokens(state.tokens, 'inline', (inline, {commented}) => {
            if (commented || !inline.children) {
                return;
            }
            const childrenTokens = inline.children;
            filterTokens(childrenTokens, 'image', (image, {commented, index}) => {
                if (!commented) {
                    processImageToken(image, index, childrenTokens, state);
                }
            });
        });
    };

    try {
        md.core.ruler.before('includes', 'images', plugin);
    } catch {
        md.core.ruler.push('images', plugin);
    }

    md.renderer.rules.image_svg = (tokens, index) => {
        const token = tokens[index];

        return String(token.attrGet('content') ?? '');
    };
};

function applyDataAttrs(svgRoot: string, dataAttrs: Record<string, string>): string {
    let result = svgRoot;

    for (const [key, value] of Object.entries(dataAttrs)) {
        if (!result.includes(`${key}=`)) {
            result = `${result} ${key}="${sanitizeHTMLAttr(value)}"`;
        }
    }

    return result;
}

const removeProcessingInstructions: PluginConfig = {
    name: 'removeProcessingInstructions',
    fn: () => {
        return {
            instruction: {
                enter: (node, parent) => {
                    const start = parent.children.indexOf(node);

                    parent.children.splice(start, 1);
                },
            },
        };
    },
};

/**
 * Return inline SVG, or an empty string when the original image must be kept.
 * @param {string | null} content Source SVG.
 * @param {ImageOptions} options Image, parser and diagnostic options.
 * @param {IDGenerator} generateID Generator used for SVG identifier prefixes.
 * @returns {string} Inline markup, or an empty result for the image fallback.
 */
function replaceSvgContent(
    content: string | null,
    options: ImageOptions,
    generateID: IDGenerator = globalGenerateID,
) {
    if (!content) {
        return '';
    }
    // monoline
    content = content.replace(/>\r?\n</g, '><').replace(/\r?\n/g, ' ');

    let optimized;
    try {
        optimized = optimize(content, {
            ...(options.svgMaxEntityCount === undefined
                ? {}
                : {maxEntityCount: options.svgMaxEntityCount}),
            plugins: [
                'removeDoctype',
                {name: 'removeComments', params: {preservePatterns: []}},
                removeProcessingInstructions,
                {
                    name: 'prefixIds',
                    params: {
                        prefix: generateID('svg'),
                        prefixClassNames: false,
                    },
                },
            ],
        });
    } catch (error) {
        if (!isSvgEntityLimitError(error)) {
            throw error;
        }
        getInvocationLogger(options).warn(
            `SVG entity limit reached: ${options.path ?? '<input>'}. Keeping the image reference. ${SVG_ENTITY_LIMIT_HINT}`,
        );
        return '';
    }

    content = optimized.data;

    // width, height
    let svgRoot = content.replace(/.*?<svg([^>]*)>.*/g, '$1');

    const {width, height} = svgRoot
        .match(/(?:width="(.*?)")|(?:height="(.*?)")/g)
        ?.reduce((acc: {[key: string]: string}, val) => {
            const [key, value] = val.split('=');
            acc[key] = value;
            return acc;
        }, {}) || {width: undefined, height: undefined};

    if (!width && options.width) {
        const sanitizedWidth = sanitizeAttribute(options.width.toString());
        svgRoot = `${svgRoot} width="${sanitizedWidth}"`;
    }
    if (!height && options.height) {
        const sanitizedHeight = sanitizeAttribute(options.height.toString());
        svgRoot = `${svgRoot} height="${sanitizedHeight}"`;
    }
    if ((!width && options.width) || (!height && options.height)) {
        content = content.replace(/<svg([^>]*)>/, `<svg${svgRoot}>`);
    }

    if (options.dataAttrs) {
        svgRoot = applyDataAttrs(svgRoot, options.dataAttrs);
        content = content.replace(/<svg([^>]*)>/, `<svg${svgRoot}>`);
    }

    // title
    const accessibleName = options.title || options.alt;
    const hasTitle = /<title>.*?<\/title>/i.test(content);
    if (!hasTitle && accessibleName) {
        // Insert title tag after the opening svg tag
        content = content.replace(/(<svg[^>]*[^/]>)/, `$1<title>${sanitizeHTMLAttr(accessibleName)}</title>`);
    }

    // Mark an SVG with an accessible name as an image for assistive technologies
    if ((hasTitle || accessibleName) && !/<svg[^>]* role=/.test(content)) {
        content = content.replace(/<svg/, '<svg role="img"');
    }

    return escapeMarkdownCharsInSvgTextNodes(content);
}

// Asterisks in SVG text nodes break markdown emphasis parsing when SVG is embedded in .md
// (e.g. merge-svg): SAI_POLICER_STAT_*</text> opens <em> until the next * in *_PPS.
function escapeMarkdownCharsInSvgTextNodes(content: string): string {
    return content.replace(/<text([^>]*)>([^<]*)<\/text>/gi, (_match, attrs, text) => {
        const escaped = text.replace(/\*/g, '&#42;');
        return `<text${attrs}>${escaped}</text>`;
    });
}

// Create an object that is the index function with an additional replaceSvgContent property
const imagesPlugin: typeof index & {
    replaceSvgContent: typeof replaceSvgContent;
} = Object.assign(index, {
    replaceSvgContent,
});

export {replaceSvgContent};
export default imagesPlugin;
