import {buildSync} from 'esbuild';
import MarkdownIt from 'markdown-it';
import {vi} from 'vitest';

import nodeSanitize, {defaultOptions} from '../src/transform/sanitize';
import nodeLog from '../src/transform/log';
import nodeParser from '../src/transform/md';
import {createParser} from '../src/transform/parser-core';
import {createBrowserHost} from '../src/transform/browser/host';
import {createSanitizer} from '../src/transform/sanitize-core';
import {browserCss} from '../src/transform/browser/css';
import {cssAdapter} from '../src/transform/css/adapter';
import {createBrowserReporter, log} from '../src/transform/browser/diagnostics';
import {
    createDocumentEnv,
    envMeta,
    parseDocumentFragmentResult,
    replayDocumentFragment,
} from '../src/transform/browser/document';

const browserSanitize = createSanitizer(cssAdapter, log).sanitize;

beforeEach(() => {
    log.clear();
    nodeLog.clear();
});

test.each([
    '<p onclick="bad()"><a href="javascript:bad()">text</a><script>bad()</script></p>',
    '<p style="color:red;position:fixed;width:20px">text</p>',
    '<style>p {color: red; width:20px} @import "bad.css";</style><p>text</p>',
    '<style>p {color: red} /*# sourceMappingURL=file:///never/read.map */</style>',
    '<style>p {color:red;</style><p>text</p>',
    '<p style="background:url(javascript:bad());--safe:20px">text</p>',
    '<p style="background:u\\72l(j\\61vascript:bad())">text</p>',
    '<svg><use href="https://example.test/bad.svg#x"></use><use href="#x"></use></svg>',
    '<svg><path id="x" d="M0 0h20" stroke="red"/></svg>',
    '<img src="image.svg" width="20" height="30" alt="Image"><h2 id="stable">Title</h2>',
])('real browser CSS adapter retains Node sanitizer policy: %s', (html) => {
    const result = browserSanitize(html, {...defaultOptions});
    expect(nodeLog.isEmpty()).toBe(true);
    expect(result).toBe(nodeSanitize(html, {...defaultOptions}));
});

test('should export the shared CSS adapter from the old browserCss path', () => {
    expect(browserCss).toBe(cssAdapter);
});

test('browser CSS graph uses the real parser and printer without source-map dependencies', () => {
    const result = buildSync({
        entryPoints: ['src/transform/css/adapter.ts'],
        platform: 'browser',
        bundle: true,
        format: 'esm',
        write: false,
        metafile: true,
    });
    const inputs = Object.keys(result.metafile.inputs);
    expect(inputs.some((path) => path.includes('node_modules/@adobe/css-tools/'))).toBe(true);
    expect(
        inputs.some((path) =>
            /(?:source-map|sourcemap|decode-uri-component|disabled|[/\\]fs(?:\.|$))/.test(path),
        ),
    ).toBe(false);
    expect(Object.values(result.metafile.outputs).flatMap(({imports}) => imports)).toEqual([]);
});

test('preserves fail-closed CSS style handling for nested rules and unsupported at-rules', () => {
    for (const css of [
        'p {color: red; @media all { color: blue; }}',
        '@layer layout {p { color: red; }} p { color: blue; }',
    ]) {
        expect(browserSanitize(`<style>${css}</style><p>text</p>`, {...defaultOptions})).toBe(
            '<p>text</p>',
        );
    }
});

test('browser reporters collect plain messages and forward each explicit document scope', () => {
    const consumer = {info: vi.fn(), warn: vi.fn(), error: vi.fn()};
    const descriptor = {
        code: 'BROWSER_HOST',
        feature: 'Legacy input',
        replacement: 'current input',
        removal: {version: '6.0.0'},
    };
    for (let i = 0; i < 2; i++) {
        const reporter = createBrowserReporter({log: consumer, diagnostics: log});
        reporter.warn(descriptor, {option: 'legacy'});
        reporter.warn(descriptor, {option: 'legacy'});
    }
    expect(consumer.warn).toHaveBeenCalledTimes(2);
    expect(log.get().warn).toHaveLength(1);
    expect(log.get().warn[0]).toMatch(/^WARN \[DEPRECATED BROWSER_HOST\]/);
    expect(log.get().warn[0]).not.toContain('\u001b');
    expect(nodeLog.isEmpty()).toBe(true);
});

test('browser helpers retain canonical capsule ownership and plain native fallback diagnostics', () => {
    const md = new MarkdownIt().use(envMeta);
    const parent = createDocumentEnv();
    parent.meta = {title: 'parent'};
    const fragment = parseDocumentFragmentResult(
        md,
        '---\nstyle: [child.css]\n---\nchild',
        parent,
        {purpose: 'reference'},
    );
    expect(parent.meta).toEqual({title: 'parent'});
    replayDocumentFragment(md, fragment, parent, {purpose: 'include'});
    expect(parent.meta).toEqual({title: 'parent', style: ['child.css']});
    expect(() =>
        replayDocumentFragment(new MarkdownIt(), fragment, {}, {purpose: 'include'}),
    ).toThrow('created by this configured parser');
    expect(nodeLog.isEmpty()).toBe(true);
    expect(log.isEmpty()).toBe(true);
});

test('Node host keeps its default attributes policy', () => {
    const parser = nodeParser({plugins: [], preprocessors: []});
    expect(parser.compileDocument(parser.parseDocument('# Heading {#stable}'))).not.toContain(
        'id="stable"',
    );
    const legacy = nodeParser({plugins: [], preprocessors: [], enableMarkdownAttrs: true});
    expect(legacy.compileDocument(legacy.parseDocument('# Heading {#stable}'))).toContain(
        'id="stable"',
    );
});

test('the real browser host retains final sanitizer protection for HTML and caller highlighter output', () => {
    const parser = createParser(
        {
            allowHTML: true,
            highlighter: () => ({html: '<img src="x" onerror="bad()"><script>bad()</script>'}),
        },
        createBrowserHost([], () => undefined, browserSanitize),
    );
    const result = parser.compileDocument(
        parser.parseDocument('<p onclick="bad()" style="color:red">safe</p>\n\n```js\nsource\n```'),
    );
    expect(result).toContain('color:red');
    expect(result).not.toContain('onclick');
    expect(result).not.toContain('onerror');
    expect(result).not.toContain('<script');
});
