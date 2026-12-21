import type {StateCore} from '../src/transform/typings';

import MarkdownIt from 'markdown-it';

import transform from '../src/transform';
import minimal from '../src/transform/browser/minimal';
import {extractFrontMatter} from '../src/transform/frontmatter';
import {getFileTokens} from '../src/transform/utilsFS';

describe('leading UTF-8 BOM', () => {
    const markdown = '# Test\n\nA\uFEFFB\n';

    it.each([{}, {disableLiquid: true}, {isLiquided: true}])(
        'recognizes the first heading and preserves interior characters with %j',
        (options) => {
            const {result} = transform('\uFEFF' + markdown, {...options, needTitle: true});

            expect(result.title).toBe('Test');
            expect(result.html).toContain('<p>A\uFEFFB</p>');
        },
    );

    it('recognizes the first heading in the minimal browser parser', () => {
        expect(minimal('\uFEFF' + markdown).result.html).toBe(minimal(markdown).result.html);
    });

    it('recognizes a heading at the start of an included file', () => {
        const state = {md: new MarkdownIt(), env: {}} as StateCore;
        const tokens = getFileTokens('child.md', state, {disableLiquid: true}, '\uFEFF' + markdown);

        expect(tokens[0].type).toBe('heading_open');
    });

    it('recognizes front matter before processing Liquid substitutions', () => {
        const source = '\uFEFF---\nvcsPath: docs/test.md\ntitle: {{ title }}\n---\n' + markdown;

        expect(extractFrontMatter(source)).toEqual([
            {vcsPath: 'docs/test.md', title: '{{ title }}'},
            markdown,
        ]);

        const {result} = transform(source, {vars: {title: 'Hello: world'}});

        expect(result.meta).toMatchObject({vcsPath: 'docs/test.md', title: 'Hello: world'});
        expect(result.html).not.toContain('vcsPath');
    });
});
