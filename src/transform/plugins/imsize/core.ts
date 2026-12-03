import type {MarkdownIt, Token} from 'markdown-it' with {'resolution-mode': 'import'};
import type {MarkdownItPluginOpts} from '../../typings';
import type {DeprecationDescriptor, DeprecationReporter} from '../../deprecation';
import type {LogConsumer} from '../../log';
import type {ImsizeOptions} from './plugin';

import {imageWithSize} from './plugin';
import {legacyImageUsage, markLegacyImage} from './positions';

const legacyDimensions: DeprecationDescriptor = {
    code: 'IMAGE_SIZE_LEGACY_SYNTAX',
    feature: 'Image size written inside the parentheses (=AxB)',
    replacement:
        'image attributes. Move the size out of the parentheses and add the attributes ' +
        'right after the closing parenthesis, with no space. ' +
        'Change `![Alt](image.png =100x200)` to `![Alt](image.png){width=100 height=200}`. ' +
        'See the migration example at <https://diplodoc.com/docs/en/syntax/media#migrate-image-dimensions>',
    removal: {version: '6.0.0'},
};

type DiagnosticContext = Partial<
    Pick<MarkdownItPluginOpts, 'path' | 'deprecations' | 'compatibility' | 'deprecationWarnings'>
> & {log?: LogConsumer};

function usages(tokens: Token[]): {path?: string}[] {
    return tokens.flatMap((token) => {
        const usage = legacyImageUsage(token);
        return [...(usage ? [usage] : []), ...usages(token.children ?? [])];
    });
}

/**
 * Install image dimensions without depending on general Markdown attributes.
 * Forked from https://github.com/tatsy/markdown-it-imsize
 * @param md - Native parser instance.
 * @param opts - Feature options and optional embedding diagnostic scope.
 * @returns Nothing; registers inline parsing and actual-use diagnostics.
 */
/**
 * Bind the existing parser to an execution-host reporter fallback.
 * @param createReporter - Host diagnostic scope for standalone native calls.
 * @returns Original feature callback with its unchanged parsing behavior.
 */
export function createImsizePlugin(
    createReporter: (options: DiagnosticContext) => DeprecationReporter,
) {
    const imsize = (md: MarkdownIt, opts: ImsizeOptions & DiagnosticContext = {}) => {
        md.inline.ruler.before(
            'emphasis',
            'image',
            imageWithSize(
                md,
                opts,
                opts.deprecationWarnings === false
                    ? undefined
                    : {
                          image: (span, token) => markLegacyImage(token, span.path),
                      },
            ),
        );
        md.core.ruler.after('inline', 'imsize_deprecation', (state) => {
            if (opts.deprecationWarnings === false) {
                return;
            }
            const images = usages(state.tokens);
            if (!images.length) {
                return;
            }
            // Standalone native calls get a new scope; injected reporters remain caller-owned.
            const reporter = opts.deprecations ?? createReporter(opts);
            for (const image of images) {
                const path = image.path?.trim() ? image.path : opts.path;
                reporter.warn(
                    legacyDimensions,
                    path?.trim() ? {location: {path}} : {option: 'imsize legacy image dimensions'},
                );
            }
        });
    };

    return imsize;
}
