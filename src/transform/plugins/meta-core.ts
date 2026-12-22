import type {MarkdownItPluginCb} from './typings';
import type {MarkdownIt} from '../typings';

import {envMeta} from '../document-meta';

/**
 * Bind metadata registration to the execution host's native-context initializer.
 * @param initializeDocumentField - Canonical field initializer, with the host's fallback.
 * @returns Existing metadata callback and YAML environment writer.
 */
export function createMetaPlugin(initializeDocumentField: (md: MarkdownIt, field: 'meta') => void) {
    const meta: MarkdownItPluginCb = (md, options) => {
        initializeDocumentField(md, 'meta');
        const path = options?.path;
        envMeta(md, (line) => {
            options?.log?.info(
                `[POSSIBLE_INVALID_FRONT_MATTER] ${path ? path + ':' : 'line '}${line} — This block looks like YAML front matter but contains a syntax error.`,
            );
        });
    };

    return meta;
}
