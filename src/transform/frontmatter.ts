import type {LogConsumer} from './log-core';

import {YAMLException, dump, load} from 'js-yaml';
import {dedent} from 'ts-dedent';
import cloneDeepWith from 'lodash/cloneDeepWith';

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

const matchMetadata = (fileContent: string) => {
    if (!fileContent.startsWith(SEP)) {
        return null;
    }

    const closeStart = fileContent.indexOf('\n' + SEP, SEP.length);
    const closeEnd = fileContent.indexOf('\n', closeStart + 1);

    if (closeStart === -1) {
        return null;
    }

    const metadata = fileContent.slice(SEP.length, closeStart).trim();
    // A standalone emphasis line between two rules would be parsed as a YAML alias.
    if (metadata.startsWith('*') && metadata.endsWith('*') && !metadata.includes('\n')) {
        return null;
    }

    return [metadata, fileContent.slice(closeEnd + 1)];
};

const duplicateKeysCompatibleLoad = (
    yaml: string,
    filePath: string | undefined,
    log: LogConsumer,
    deprecationWarnings: boolean,
) => {
    try {
        return load(yaml);
    } catch (e) {
        if (e instanceof YAMLException) {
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
    const matches = matchMetadata(stripLeadingBom(fileContent));

    if (matches) {
        const [metadata, strippedContent] = matches;

        return [
            cloneDeepWith(
                duplicateKeysCompatibleLoad(
                    escapeLiquid(metadata),
                    filePath,
                    logger,
                    deprecationWarnings,
                ) as FrontMatter,
                (v) => (typeof v === 'string' ? unescapeLiquid(v) : undefined),
            ),
            strippedContent,
        ];
    }

    return [{}, fileContent];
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
