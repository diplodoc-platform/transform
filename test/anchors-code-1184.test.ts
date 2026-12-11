import {dirname} from 'path';
import MarkdownIt from 'markdown-it';

import anchors from '../src/transform/plugins/anchors';
import {log} from '../src/transform/log';

const mocksPath = require.resolve('./mocks/link.md');

const headingTokens = (text: string, opts: {extractTitle?: boolean; isLintRun?: boolean} = {}) => {
    const md = new MarkdownIt();

    md.use(anchors, {
        path: mocksPath,
        root: dirname(mocksPath),
        rootPublicPath: '',
        lang: 'en',
        log,
        transformLink: (value: string) => value,
        extractTitle: true,
        isLintRun: true,
        ...opts,
    });

    return md.parse(text, {}).filter((token) => token.type === 'heading_open');
};

const headingIds = (text: string) =>
    headingTokens(text).map((token) => token.attrGet('id'));

describe('Anchors for inline-code headings (#1184)', () => {
    it('gives a code-only heading with a trailing colon a non-empty anchor', () => {
        expect(headingIds('#### `<mask-value>`:')).toEqual(['mask-value']);
    });

    it('gives a triple-backtick code heading with a trailing colon a non-empty anchor', () => {
        expect(headingIds('#### ```<mask-value>```:')).toEqual(['mask-value']);
    });

    it('keeps a code-only heading anchored', () => {
        expect(headingIds('#### `<mask-value>`')).toEqual(['mask-value']);
    });

    it('excludes a trailing HTML comment from the anchor', () => {
        const ids = headingIds('#### `<mask-value>` <!-- not_a_secret -->');

        expect(ids).toEqual(['mask-value']);
        expect(ids[0]).not.toContain('secret');
    });

    it('excludes a trailing HTML comment after a code heading with parameters', () => {
        const ids = headingIds(
            "#### ```bgp vrf=['name']> peer-group=['name']> [no] password <password>```<!-- not_a_secret -->",
        );

        expect(ids[0]).toBeTruthy();
        expect(ids[0]).not.toContain('secret');
        expect(ids[0]?.startsWith('bgp')).toBe(true);
    });
});
