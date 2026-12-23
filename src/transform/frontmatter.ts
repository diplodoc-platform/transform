import type {LogConsumer} from './log-core';

import {YAMLException, dump, load} from 'js-yaml';
import {dedent} from 'ts-dedent';
import cloneDeepWith from 'lodash/cloneDeepWith';

import {parseMetadata} from './document-meta';
import {log as defaultLog} from './log';
import {forwardDeprecation} from './log-core';
import {stripLeadingBom} from './parser-policy';

export type FrontMatter = {
    [key: string]: unknown;
    metadata?: Record<string, unknown>[];
};

const SEP = '---';

/**
 * Temporary workaround to enable parsing YAML metadata from potentially
 * Liquid-aware source files
 * @param content Input string which could contain Liquid-style substitution syntax (which clashes with YAML
 * object syntax)
 * @returns String with `{}` escaped, ready to be parsed with `js-yaml`
 */
const escapeLiquid = (content: string): string =>
    content.replace(/{{/g, '(({{').replace(/}}/g, '}}))');

/**
 * Inverse of a workaround defined above.
 * @see `escapeLiquid`
 * @param escapedContent Input string with `{}` escaped with backslashes
 * @returns Unescaped string
 */
const unescapeLiquid = (escapedContent: string): string =>
    escapedContent.replace(/\(\({{/g, '{{').replace(/}}\)\)/g, '}}');

// Keep the raw header boundary in sync with @diplodoc/liquid. Adjacent delimiters
// close an empty header before any thematic break in the body.
const EMPTY_FRONT_MATTER = /^-{3,} *\r?\n-{3,}(?: *\r?\n|$)/;
const FRONT_MATTER = /^-{3,} *\r?\n([\s\S]*?)\r?\n-{3,}(?: *\r?\n|$)/;

const duplicateKeysCompatibleLoad = (
    yaml: string,
    filePath: string | undefined,
    log: LogConsumer,
    deprecationWarnings: boolean,
) => {
    try {
        return load(yaml);
    } catch (e) {
        if (e instanceof YAMLException && e.reason === 'duplicated mapping key') {
            const result = load(yaml, {json: true});
            if (!deprecationWarnings) {
                return result;
            }

            const duplicateKeysDeprecationWarning = dedent`
                In ${filePath ?? '(unknown)'}: Encountered a YAML parsing exception when processing file metadata: ${e.reason}.
                It's highly possible the input file contains duplicate mapping keys.
                Will retry processing with necessary compatibility flags.
                Please note that this behaviour is DEPRECATED and WILL be removed in a future version
                without further notice, so the build WILL fail when supplied with YAML-incompatible meta.
            `;

            forwardDeprecation(log, duplicateKeysDeprecationWarning);

            return result;
        }

        throw e;
    }
};

export const extractFrontMatter = (
    fileContent: string,
    filePath?: string,
    logger: LogConsumer = defaultLog,
    deprecationWarnings = true,
): [FrontMatter, string] => {
    const source = stripLeadingBom(fileContent);
    const match = EMPTY_FRONT_MATTER.exec(source) ?? FRONT_MATTER.exec(source);
    if (!match) {
        return [{}, fileContent];
    }

    const [prefix, metadata = ''] = match;
    const data = parseMetadata(escapeLiquid(metadata), (yaml) =>
        duplicateKeysCompatibleLoad(yaml, filePath, logger, deprecationWarnings),
    );
    if (!data) {
        return [{}, fileContent];
    }

    return [
        cloneDeepWith(data, (v) => (typeof v === 'string' ? unescapeLiquid(v) : undefined)),
        source.slice(prefix.length),
    ];
};

export const composeFrontMatter = (frontMatter: FrontMatter, strippedContent: string) => {
    const dumped = dump(frontMatter, {lineWidth: -1}).trim();

    // This empty object check is a bit naive
    // The other option would be to check if all own fields are `undefined`,
    // since we exploit passing in `undefined` to remove a field quite a bit
    if (dumped === '{}') {
        return strippedContent;
    }

    return `${SEP}\n${dumped}\n${SEP}\n${strippedContent}`;
};
