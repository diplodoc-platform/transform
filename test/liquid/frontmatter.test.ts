import dedent from 'ts-dedent';

import transform from '../../src/transform';
import {composeFrontMatter, extractFrontMatter} from '../../src/transform/frontmatter';
import liquidDocument from '../../src/transform/liquid';

describe('front matter delimiters', () => {
    it.each([
        ['---\ntitle: Results\n---some text', '---some text'],
        ['---\ntitle: Results\n--- more\nBody', '--- more'],
        ['\uFEFF---\r\ntitle: Results\r\n----suffix\r\nBody', '----suffix'],
        ['---title: Results\n---\nBody', '---title: Results'],
    ])('keeps content when a delimiter is not a standalone line %#', (input, text) => {
        expect(extractFrontMatter(input)).toEqual([{}, input]);
        for (const options of [{}, {disableLiquid: true}, {isLiquided: true}]) {
            const {result} = transform(input, options);
            expect(result.meta).toEqual({});
            expect(result.html).toContain(text);
            expect(result.html).toContain('Results');
        }
    });

    it('continues past a YAML key starting with dashes to the actual closing line', () => {
        const input = '---\ntitle: Results\n---key: value\n---\nBody';
        const meta = {title: 'Results', '---key': 'value'};
        expect(extractFrontMatter(input)).toEqual([meta, 'Body']);
        expect(transform(input).result.meta).toEqual(meta);
    });

    it('matches Liquid delimiters with longer lines, spaces and CRLF', () => {
        const input = '----  \r\ntitle: Results\r\n-----  \r\nBody';
        expect(extractFrontMatter(input)).toEqual([{title: 'Results'}, 'Body']);
        expect(transform(input).result.html).toBe('<p>Body</p>\n');
    });

    it('preserves indented dashes inside a YAML block scalar during extraction', () => {
        const input = '---\ntitle: |\n  fragment\n  ---\n  continued\n---\nBody';
        expect(extractFrontMatter(input)).toEqual([{title: 'fragment\n---\ncontinued\n'}, 'Body']);
    });

    it('preserves whitespace-padded access metadata in preprocessed documents', () => {
        const input = '\uFEFF \t--- \r\nrestricted-access: team\r\n ---\t\r\nBody';
        const {result} = transform(input, {isLiquided: true});
        expect(result.meta).toEqual({'restricted-access': 'team'});
        expect(result.html).toBe('<p>Body</p>\n');
    });
});

describe('Markdown between thematic breaks', () => {
    it.each([{}, {disableLiquid: true}, {isLiquided: true}])(
        'reports likely broken metadata once per document %#',
        (options) => {
            const info = vi.fn();
            const input = '\uFEFF---\r\ntitle: Results\r\ndescription: [broken\r\n---\r\nBody';
            const output = transform(input, {
                ...options,
                path: 'file.md',
                log: {info, warn: vi.fn(), error: vi.fn()},
                deprecationWarnings: false,
            });
            expect(output.result.html).toContain('[broken');
            expect(info).toHaveBeenCalledOnce();
            expect(info).toHaveBeenCalledWith(
                '[POSSIBLE_INVALID_FRONT_MATTER] file.md:3 — This block looks like YAML front matter but contains a syntax error.',
            );
            expect(output.logs.warn).toEqual([]);
            expect(output.logs.error).toEqual([]);
        },
    );

    it('recognizes multiple custom fields and omits the YAML contents from logs', () => {
        const {logs} = transform('---\nfoo: bar\ncustom-key: [private\n---');
        expect(logs.info).toHaveLength(1);
        expect(logs.info[0]).toContain('[POSSIBLE_INVALID_FRONT_MATTER] line 3');
        expect(logs.info[0]).not.toContain('private');
    });

    it.each([
        '**Results**',
        '[link](url)',
        '> Text',
        '`code`',
        'title: Valid',
        'Text: [link](url)',
        '```yaml\ntitle: [example\n```',
        '**Heading**\ntitle: [example',
    ])('does not diagnose ordinary Markdown or valid YAML: %s', (body) => {
        expect(transform(`---\n${body}\n---`).logs.info).toEqual([]);
    });

    it.each([
        '---\n**Результаты внедрения**\n---',
        '\uFEFF---\r\n**Results: deployment**\r\n---\r\n\r\nBody',
        '---\n\n**Results**\n\n---\n',
        '---\n*Results*\n---\n',
        '---\n[Results](https://example.org)\n---\n',
        '---\n> Results\n> More text\n---\n',
        '---\n`code`\n---\n',
        '---\n__Results__\n---\n',
        '---\n- First\n- Second\n---\n',
        '---\n# Results\n---\n',
        '---\nfalse\n---\n',
        '---\n0\n---\n',
        '---\n2026-12-22\n---\n',
        '---\ntitle: [broken\n---\nBody',
    ])('renders the original Markdown with and without Liquid %#', (input) => {
        expect(extractFrontMatter(input)).toEqual([{}, input]);
        const options = {generateID: () => 'fixed-id'};
        const {html} = transform(input, options).result;

        expect(html).toContain('<hr');
        expect(html).toBe(transform(input, {...options, disableLiquid: true}).result.html);
    });

    it('keeps the first thematic break after empty front matter', () => {
        const body = '---\n**Results**\n---\n';

        expect(transform('---\n---\n\n' + body).result.html).toBe(
            transform(body, {disableLiquid: true}).result.html,
        );
    });

    it('extracts metadata at end of file without repeating it in the body', () => {
        expect(extractFrontMatter('---\ntitle: Results\n---')).toEqual([{title: 'Results'}, '']);
    });
});

describe('front matter extract/emplace utility function pair', () => {
    it.each([
        dedent`
        ---
        prop: value
        ---
        # Content.
        `,
        dedent`
        ---
        prop: value
        ---

        # Content.
        `,
        dedent`
        ---
        prop: value
        ---





        # Content.
        `,
        dedent`
        # Content.
        `,
        dedent`




        # Content.
        `,
    ])(
        `preserves the same amount of linebreaks between front matter block and content %#`,
        (input) => {
            const [frontMatter, strippedContent] = extractFrontMatter(input);
            const emplaced = composeFrontMatter(frontMatter, strippedContent);

            expect(emplaced).toEqual(input);
        },
    );

    it('is able to handle YAML with unquoted substitution syntax', () => {
        const content = dedent`
        ---
        prop: {{ wouldbreak }}
        note: This snippet typically shouldn't be able to get parsed, since {} is object syntax in YAML.
        ---

        Test.
        `;

        const [frontMatter] = extractFrontMatter(content);

        expect(frontMatter).toMatchObject({prop: '{{ wouldbreak }}'});
    });
});

describe('Liquid substitutions in front matter (formerly metadata)', () => {
    it('work as intended when substituded with an empty string', () => {
        const content = dedent`
            ---
            verbatim: {{ var }}
            quotedSingle: '{{ var }}'
            quotedDouble: "{{ var }}"
            ---

            # Some content.
        `;

        const liquidProcessed = liquidDocument(content, {var: ''}, 'frontmatter.test.ts.md');

        const [frontMatter] = extractFrontMatter(liquidProcessed);

        expect(frontMatter).toEqual({
            verbatim: '',
            quotedSingle: '',
            quotedDouble: '',
        });
    });

    it.each([
        {
            description: 'single quotes',
            content: dedent`
            ---
            quotes: '{{ withQuotes }}'
            ---
            Content
            `,
            vars: {withQuotes: "This isn't your typical substitution. It has single quotes."},
        },
        {
            description: 'double quotes',
            content: dedent`
            ---
            quotes: "{{ withQuotes }}"
            ---
            Content
            `,
            vars: {
                withQuotes: `"When you arise in the morning, think of what a precious privilege it is to be alive - to breathe, to think, to enjoy, to love." — Marcus Aurelius (allegedly)`,
            },
        },
        {
            description: 'curly braces',
            content: dedent`
            ---
            braces: {{ braces }}
            ---
            Content
            `,
            vars: {braces: '{}'},
        },
        {
            description: 'square brackets',
            content: dedent`
            ---
            brackets: {{ brackets }}
            ---
            Content
            `,
            vars: {brackets: '[]'},
        },
        {
            description: 'YAML multiline syntax',
            content: dedent`
            ---
            multiline: {{ multiline }}
            ---
            Content
            `,
            vars: {multiline: '>- This should break, right?\n\tRight?'},
        },
    ])(
        'should not fail even when variables contain reserved characters ($description)',
        ({content, vars}) => {
            const liquidProcessed = liquidDocument(content, vars, 'frontmatter.test.ts.md');

            expect(liquidProcessed).toMatchSnapshot();
        },
    );
});
