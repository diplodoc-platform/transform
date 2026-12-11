import type {CssAdapter} from '../sanitize-core';

import {
    type CssAtRuleAST,
    type CssDeclarationAST,
    CssTypes,
    parse,
    stringify,
} from '@adobe/css-tools';

// Keep the sanitizer's previous syntax boundary. The parser also recognizes
// newer at-rules and CSS nesting, which the legacy parser rejected.
const legacyRules = new Set([
    CssTypes.charset,
    CssTypes.comment,
    CssTypes.customMedia,
    CssTypes.document,
    CssTypes.fontFace,
    CssTypes.host,
    CssTypes.import,
    CssTypes.keyframes,
    CssTypes.media,
    CssTypes.namespace,
    CssTypes.page,
    CssTypes.rule,
    CssTypes.supports,
]);

function isLegacyRule(rule: CssAtRuleAST | CssDeclarationAST): boolean {
    if (!legacyRules.has(rule.type)) {
        return false;
    }

    if ('declarations' in rule) {
        return rule.declarations.every(
            ({type}) => type === CssTypes.declaration || type === CssTypes.comment,
        );
    }

    return !('rules' in rule) || (rule.rules?.every(isLegacyRule) ?? true);
}

export const cssAdapter: CssAdapter = {
    parse(source) {
        const stylesheet = parse(source);

        if (!stylesheet.stylesheet.rules.every(isLegacyRule)) {
            throw new Error('Unsupported CSS rule');
        }

        return stylesheet;
    },
    stringify,
};
