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

describe('Anchors deduplication collisions (#1191)', () => {
    it('does not collide a deduplicated id with a later real slug', () => {
        expect(headingIds('## Step\n\n## Step\n\n## Step1')).toEqual([
            'step',
            'step1',
            'step2',
        ]);
    });

    it('does not collide a deduplicated id with an earlier real slug', () => {
        expect(headingIds('## Step1\n\n## Step\n\n## Step')).toEqual([
            'step1',
            'step',
            'step2',
        ]);
    });

    it('does not collide a deduplicated id with a custom id', () => {
        expect(headingIds('## A\n\n## A\n\n## Other {#a1}')).toEqual([
            'a',
            'a1',
            'a11',
        ]);
    });

    it('produces unique ids for the repro in #1191', () => {
        const ids = headingIds('## Step\n\n## Step\n\n## Step1');

        expect(new Set(ids).size).toEqual(ids.length);
    });
});
