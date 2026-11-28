import transform from '../src/transform';
import table from '../src/transform/plugins/table';
import {highlighter} from './highlighter-fixture';

const transformYfm = (text: string) => {
    const {
        result: {html},
    } = transform(text, {
        highlighter,
        plugins: [table],
        enableMarkdownAttrs: false,
    });
    return html;
};

const input = [
    '1. test list item 1',
    '2. test list item 2',
    '',
    '## Test',
    '',
    '#|',
    '|| **Head 1** | **Head 2** ||',
    '|| Test | Test:',
    '1. foo',
    '2. bar',
    '||',
    '|#',
].join('\n');

describe('Ordered list numbering inside a table cell (diplodoc-platform/transform#580)', () => {
    it('restarts numbering at 1 instead of continuing the outer list', () => {
        const html = transformYfm(input);

        // The list inside the table cell must be rendered as a plain <ol>:
        // without a start attribute and without a --hier-list-start offset,
        // so its items are numbered 1, 2 instead of 2.1, 2.2.
        expect(html.replace(/\s+/g, '')).toContain('<ol><li>foo</li><li>bar</li></ol>');
        expect(html).not.toContain('--hier-list-start');
    });

    it('keeps the outer list unchanged', () => {
        const html = transformYfm(input);

        expect(html.replace(/\s+/g, '')).toContain(
            '<ol><li>testlistitem1</li><li>testlistitem2</li></ol>',
        );
    });
});
