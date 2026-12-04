import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {copyFileSync, readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {runInNewContext} from 'node:vm';

/**
 * Verify real installed browser declarations and closed ordinary bundler graphs.
 * @param {string} consumerRoot - Outside-workspace installed package fixture.
 * @param {string} compiler - The real TypeScript compiler executable.
 * @param {Function} buildSync - Ordinary esbuild API, with no resolver overrides.
 * @returns {void} Nothing; failed assertions throw.
 */
export function verifyBrowserPackage(consumerRoot, compiler, buildSync) {
    copyFileSync(
        fileURLToPath(new URL('./browser-package-types.mts.txt', import.meta.url)),
        join(consumerRoot, 'browser-types.mts'),
    );
    const config = {
        compilerOptions: {
            target: 'ES2022',
            lib: ['ES2022', 'DOM'],
            types: [],
            strict: true,
            skipLibCheck: false,
            noEmit: true,
            module: 'NodeNext',
            moduleResolution: 'NodeNext',
        },
        files: ['browser-types.mts'],
    };
    const configPath = join(consumerRoot, 'browser-tsconfig.json');
    for (const mode of ['NodeNext', 'Bundler']) {
        config.compilerOptions.module = mode === 'Bundler' ? 'Preserve' : mode;
        config.compilerOptions.moduleResolution = mode;
        writeFileSync(configPath, JSON.stringify(config));
        const trace = execFileSync(process.execPath, [compiler, '-p', configPath, '--listFiles'], {
            encoding: 'utf8',
        });
        writeFileSync(join(consumerRoot, `browser-types-${mode}.log`), trace);
        assert.doesNotMatch(trace, /node_modules[/\\]@types[/\\]node[/\\]/);
        assert.equal(
            trace.split('\n').filter((path) => path.endsWith('/lib/shared-types.d.ts')).length,
            1,
        );
    }
    writeFileSync(
        join(consumerRoot, 'browser-augmentation.mts'),
        `
import {type ParserEnv as NodeEnv} from '@diplodoc/transform/types';
import {type DocumentEnv as NodeDocument} from '@diplodoc/transform/document';
import {createParser, type ParserEnv, type DocumentEnv, type ParsedDocumentFragment} from '@diplodoc/transform/portable';
import {type ParserEnv as MinimalEnv, type ParsedDocumentFragment as MinimalFragment} from '@diplodoc/transform/portable/minimal';
declare module '@diplodoc/transform/types' {interface ParserEnv {consumerField: {owned: true}}}
declare module '@diplodoc/transform/document' {interface DocumentEnv {documentField: {owned: true}}}
declare const node: NodeEnv;
declare const nodeDocument: NodeDocument;
declare const browser: ParserEnv;
declare const minimal: MinimalEnv;
declare const fragment: ParsedDocumentFragment;
const fromNode: ParserEnv = node;
const toNode: NodeEnv = browser;
const fromMinimal: ParserEnv = minimal;
const fromNodeDocument: DocumentEnv = nodeDocument;
const toMinimal: MinimalFragment = fragment;
createParser().parseDocument('text', env => {
    const consumerField: {owned: true} = env.consumerField;
    const documentField: {owned: true} = env.documentField;
    void [consumerField, documentField];
});
void [fromNode, toNode, fromMinimal, fromNodeDocument, toMinimal];
`,
    );
    config.compilerOptions.module = 'NodeNext';
    config.compilerOptions.moduleResolution = 'NodeNext';
    config.compilerOptions.types = ['node'];
    config.files = ['browser-augmentation.mts'];
    writeFileSync(configPath, JSON.stringify(config));
    execFileSync(process.execPath, [compiler, '-p', configPath], {stdio: 'inherit'});
    const report = {};
    for (const entry of ['portable', 'portable/minimal']) {
        const result = buildSync({
            absWorkingDir: consumerRoot,
            stdin: {
                contents: `import transform from '@diplodoc/transform/${entry}'; globalThis.transform = transform;`,
                resolveDir: consumerRoot,
            },
            bundle: true,
            platform: 'browser',
            format: 'esm',
            write: false,
            metafile: true,
        });
        assert.deepEqual(
            Object.values(result.metafile.outputs).flatMap(({imports}) => imports),
            [],
        );
        const code = result.outputFiles[0].text;
        assert.doesNotMatch(
            code,
            /(?:require|import)\(["'](?:node:|fs["']|path["']|highlight\.js)/,
        );
        const inputs = Object.keys(result.metafile.inputs);
        const sources = inputs
            .filter((input) => /[/\\]dist[/\\]browser[/\\].*\.mjs$/.test(input))
            .flatMap(
                (input) => JSON.parse(readFileSync(join(consumerRoot, input + '.map'))).sources,
            );
        assert.ok(sources.length, `Missing browser source map for ${entry}`);
        const sanitizerImplementation =
            /(?:sanitize-core\.ts|css\/adapter\.ts|node_modules\/(?:sanitize-html|cssfilter|cheerio|css)\/)/;
        assert.equal(
            sources.some((source) => sanitizerImplementation.test(source)),
            entry === 'portable',
        );
        report[entry] = {
            bytes: result.outputFiles[0].contents.length,
            inputs,
        };
    }
    const sanitizer = buildSync({
        absWorkingDir: consumerRoot,
        stdin: {
            contents: "export {sanitize, sanitizeStyles} from '@diplodoc/transform/sanitize';",
            resolveDir: consumerRoot,
        },
        bundle: true,
        platform: 'browser',
        format: 'iife',
        globalName: 'sanitizer',
        write: false,
        metafile: true,
    });
    assert.deepEqual(
        Object.values(sanitizer.metafile.outputs).flatMap(({imports}) => imports),
        [],
    );
    const [bundle] = sanitizer.outputFiles;
    assert.doesNotMatch(
        bundle.text,
        /(?:require|import)\(\s*["'](?:node:|(?:fs|path|url)(?:["']|\/))/,
    );
    report.sanitize = {
        bytes: bundle.contents.length,
        inputs: Object.keys(sanitizer.metafile.inputs),
    };
    const {sanitize, sanitizeStyles} = runInNewContext(bundle.text + '\nsanitizer', {
        atob,
        TextDecoder,
        URL,
    });
    assert.equal(sanitize('<form><b>Text</b></form>'), '<b>Text</b>');
    assert.equal(
        sanitizeStyles('<style>p { color: red; display: block }</style>', {
            cssWhiteList: {color: true},
        }),
        '<style>p {\n  color: red;\n}</style>',
    );

    const withCode = buildSync({
        absWorkingDir: consumerRoot,
        stdin: {
            contents: `
                export {default as transform} from '@diplodoc/transform/browser/minimal';
                export {default as code} from '@diplodoc/transform/plugins/code';
            `,
            resolveDir: consumerRoot,
        },
        bundle: true,
        platform: 'browser',
        format: 'esm',
        write: false,
        metafile: true,
    });
    const withCodeInputs = Object.keys(withCode.metafile.inputs);
    const extraParsers = withCodeInputs.filter((input) =>
        /(?:^|\/)lib\/markdown-it-runtime\.js$|(?:^|\/)node_modules\/markdown-it\//.test(input),
    );
    assert.deepEqual(extraParsers, [], 'The code plugin bundled an additional Markdown-it parser');

    report['browser/minimal + plugins/code'] = {
        bytes: withCode.outputFiles[0].contents.length,
        inputs: withCodeInputs,
    };
    writeFileSync(
        join(consumerRoot, 'browser-package-graphs.json'),
        JSON.stringify(report, null, 2),
    );
    assert.ok(readFileSync(join(consumerRoot, 'browser-types-NodeNext.log')).length);
}
