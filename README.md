**english** | [русский](https://github.com/diplodoc-platform/transform/blob/master/README.ru.md)

---

[![NPM version](https://img.shields.io/npm/v/@diplodoc/transform.svg?style=flat)](https://www.npmjs.org/package/@diplodoc/transform)
[![Quality Gate Status](https://sonarcloud.io/api/project_badges/measure?project=diplodoc-platform_transform&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=diplodoc-platform_transform)
[![Coverage](https://sonarcloud.io/api/project_badges/measure?project=diplodoc-platform_transform&metric=coverage)](https://sonarcloud.io/summary/new_code?id=diplodoc-platform_transform)
[![Maintainability Rating](https://sonarcloud.io/api/project_badges/measure?project=diplodoc-platform_transform&metric=sqale_rating)](https://sonarcloud.io/summary/new_code?id=diplodoc-platform_transform)
[![Reliability Rating](https://sonarcloud.io/api/project_badges/measure?project=diplodoc-platform_transform&metric=reliability_rating)](https://sonarcloud.io/summary/new_code?id=diplodoc-platform_transform)
[![Security Rating](https://sonarcloud.io/api/project_badges/measure?project=diplodoc-platform_transform&metric=security_rating)](https://sonarcloud.io/summary/new_code?id=diplodoc-platform_transform)

# Diplodoc transform

Core transformation package for the Diplodoc platform. Converts Yandex Flavored Markdown (YFM) to HTML with support for interactive components and extensible plugin architecture.

Use it in your code to work with text during program execution. For example, to display user-generated content.

## Features

- **YFM to HTML transformation** — Core markdown processing with YFM extensions
- **Plugin system** — Extensible architecture using extension packages (cut, tabs, file)
- **Client-side runtime** — Interactive components (tabs, cuts, terms, anchors, etc.)
- **SCSS styles** — Comprehensive styling system with CSS variables
- **Multiple output formats** — HTML, metadata, titles, headings
- **HTML sanitization** — Built-in XSS protection with customizable sanitizer

> **Note**: Liquid template support and YFMLint integration are deprecated. Use separate packages (`@diplodoc/liquid` and `@diplodoc/yfmlint`) instead.

## General Markdown attributes

General-purpose attributes are opt-in. By default `Hello {name}` and
`Hello { name }` remain text. Set `enableMarkdownAttrs: true` in flat options,
or `core: {enableMarkdownAttrs: true}` with `defineTransformOptions`, to retain
the pinned attributes parser for paragraph IDs, classes and extra attributes.
Standalone heading IDs and image dimensions keep their dedicated plugin behavior.
Mixed heading attributes and paragraph-fragment includes require the explicit
compatibility setting until that content is migrated.

The retained bundled linter uses the same default-off selector. Standalone
`@diplodoc/yfmlint` has its own default-on compatibility policy; callers should
pass the same explicit selector to their renderer and linter.

## Installation {#install}

1. Install a package:

   ```shell
   npm i @diplodoc/transform
   ```

1. Add the package in your code using the `require()` or `import()` function:

   ```javascript
   const transform = require('@diplodoc/transform');
   ```

1. To ensure text is displayed properly, add CSS styles and client scripts to the project:

   ```css
   @import '~@diplodoc/transform/dist/css/yfm.css';
   ```

   ```javascript
   import '@diplodoc/transform/dist/js/yfm';
   ```

## Usage {#use}

The package provides the `transform()` function:

- Input data: [Settings](https://diplodoc.com/docs/en/tools/transform/settings) and a string with YFM.
- Returned value: An object with the `result` and `logs` fields.

Transform ignores a leading UTF-8 byte order mark in Markdown files, including
files loaded by the include plugin. It preserves U+FEFF characters inside the text.

### Result field

`result`: Resulting object, contains the fields:

- `html`: A line with HTML.
- `meta`: Metadata from the transmitted content.
- `title`: The document title. Returned if `extractTitle = true` or `needTitle = true`.
- `headings`: A list of document headers.

### Logs field

`logs`: Information about the transformation process, includes arrays:

- `error`: Errors.
- `warn`: Warnings.
- `info`: Additional information.

### Example of a function invocation

```javascript
const fs = require('fs');
const transform = require('@diplodoc/transform');

const content = fs.readFileSync(filePath, 'utf');
const vars = {user: {name: 'Alice'}};

const {
  result: {html, meta, title, headings},
  logs,
} = transform(content, {vars});
```

### Inline syntax and footnotes

The standard preset enables underline, subscript, reference footnotes, and task
lists. Select each independently or compose its stable callback with your own
plugin list. See [inline syntax](docs/inline-syntax.md) and
[footnotes and task lists](docs/footnotes.md) for configuration and composition.

Cut, Notes and Tabs also have per-feature colon-syntax modes and a pure source
migrator. See [block directives](docs/block-directives.md) for the grammar,
examples, diagnostic limits and conservative migration contract.

### Custom HTML Sanitizer

You can replace the default HTML sanitizer with your own implementation by providing a `sanitize` function in the options:

```javascript
const customSanitizer = (html, options) => {
  // Your custom sanitization logic here
  return sanitizedHtml;
};

const {result} = transform(content, {
  sanitize: customSanitizer,
  // Other options...
});
```

This is useful when you need to implement specific sanitization rules or integrate with a different sanitization library. The sanitizer function should accept HTML string as input and return sanitized HTML.

### Passive HTML embeds

The default sanitizer preserves `srcdoc` only for HTML-extension iframes marked
`data-yfm-sandbox-mode="srcdoc"` with an explicit passive sandbox: empty, or only
`allow-same-origin`. For CLI integration, configure the HTML plugin with
`sandbox: 'allow-same-origin'` so its parent runtime can read the embedded document.
Keep `sanitizeHtml` enabled in CLI and the HTML plugin's default sanitizer enabled.

Embedded markup is sanitized again with the default outer policy. Nested frames,
objects, embeds and author-supplied base/meta tags are removed; a fixed CSP blocks
scripts, objects and base URLs. Unsafe sandbox flags, including `allow-scripts`,
leave `srcdoc` blocked. Ordinary iframe URLs follow the existing sanitizer policy;
explicit sandbox restrictions are retained.
This mode intentionally does not support active scripts or nested browsing contexts.

## License

MIT

## CSS public variables

**common**

- `--yfm-color-text`
- `--yfm-color-link`
- `--yfm-color-base`
- `--yfm-color-link-hover`
- `--yfm-color-border`
- `--yfm-color-accent`
- `--yfm-tab-size`
- `--yfm-text-block-margin-block`
- `--yfm-text-block-margin-inline`
- `--yfm-font-size`
- `--yfm-font-line-height`
- `--yfm-font-size-h1`
- `--yfm-font-line-height-h1`
- `--yfm-font-size-h2`
- `--yfm-font-line-height-h2`
- `--yfm-font-size-h3`
- `--yfm-font-line-height-h3`
- `--yfm-font-size-h4`
- `--yfm-font-line-height-h4`
- `--yfm-font-size-h5`
- `--yfm-font-line-height-h5`
- `--yfm-font-size-h6`
- `--yfm-font-line-height-h6`
- `--yfm-hr-height`
- `--yfm-hr-margin`

**code**

- `--yfm-color-inline-code`
- `--yfm-color-inline-code-background`
- `--yfm-color-code-background`
- `--yfm-tab-size-code`

**hightlight**

- `--yfm-color-hljs-background`
- `--yfm-color-hljs-subst`
- `--yfm-color-hljs-comment`
- `--yfm-color-hljs-deletion`
- `--yfm-color-hljs-section`
- `--yfm-color-hljs-pseudo`
- `--yfm-color-hljs-literal`
- `--yfm-color-hljs-addition`
- `--yfm-color-hljs-meta`
- `--yfm-color-hljs-meta-string`

**note**

- `--yfm-color-note-tip`
- `--yfm-color-note-tip-background`
- `--yfm-color-note-warning`
- `--yfm-color-note-warning-background`
- `--yfm-color-note-important-background`
- `--yfm-color-note-info`
- `--yfm-color-note-info-background`

**term**

- `--yfm-color-term-title`
- `--yfm-color-term-title-hover`
- `--yfm-color-term-dfn-background`
- `--yfm-color-term-dfn-shadow`
- `--yfm-color-term-dfn-pseudo-shadow`

**modal**

- `--yfm-color-modal-content`
- `--yfm-color-modal-actions-hover`
- `--yfm-color-modal-wide-content`
- `--yfm-color-modal-wide-content-overlay`

**file**

- `--yfm-file-icon`
- `--yfm-file-icon-color`

**list**

- `--yfm-list-item-margin-block`
- `--yfm-list-text-margin-block`
- `--yfm-list-text-only-margin-block`
- `--yfm-list-text-last-margin-block`

**table**

- `--yfm-table-border-radius` (default: `8px`; reset to `0px` in the wide modal content)
- `--yfm-table-cell-padding-block` (default: `10px`, applies to `th` and `td`)
- `--yfm-table-cell-padding-inline` (default: `20px`, applies to `th` and `td`)
- `--yfm-color-table`
- `--yfm-color-table-border`
- `--yfm-color-table-background`
- `--yfm-color-table-head-background`
- `--yfm-color-table-stripe-row-background`

## Development

### Setup

```bash
# Install dependencies
npm install

# Build server-side code
npm run build:lib

# Build client-side assets
npm run build:dist

# Build both
npm run build

# Run unit tests
npm test

# Type check
npm run typecheck

# Lint code
npm run lint
```

### Development Workflow

```bash
# Watch mode for server-side code
npm run dev:lib

# Start playground (interactive YFM testing)
npm run playground
```

## Contributing

### Tests

This package features unit tests run by Jest (to be migrated to Vitest) and e2e & visual tests run by Playwright. Playwright tests are located in `e2e` sub-package.

#### Playwright: prerequisites

To ensure maximum reproducibility and to avoid unwanted variance introduced by using different platforms
between CI environments and contributors' dev environments, it is recommended to run Playwright tests locally using
the `test:playwright` package script, which sets up a testing environment in a Docker container.

```sh
$ npm run test:playwright
```

This assumes you have Docker CLI and Docker Engine installed.

To use Playwright in UI mode, instead use the `playwright:docker:ui` script:

```sh
$ cd e2e
$ npm run playwright:docker:ui
```

##### macOS users: unable/unwilling to use Docker Desktop?

Due to somewhat recent licensing changes, using Docker Desktop in enterprise setting is not free anymore.
Consider using [Lima](https://github.com/lima-vm/lima) or some of its wrappers, such as [Colima](https://github.com/abiosoft/colima) or [Rancher Desktop](https://rancherdesktop.io/).

You can pass a `LIMA_INSTANCE` environment variable to `playwright:docker`/`test:playwright`:

```sh
$ LIMA_INSTANCE=instancename npm run test:playwright
```

This ensures the `DOCKER_HOST` is set as necessary.

## Documentation

For detailed information about architecture, development, and contributing, see [AGENTS.md](./AGENTS.md).

See the [Transform 5 migration guide](https://github.com/diplodoc-platform/transform/blob/aacb847463e98c4025f05078134b910841e729a2/docs/migrations/transform-5.md) for the
major-version changes, accepted local consumer checks and known validation limits.

## Public module entry points

Use the package root with either native ESM or CommonJS. Both resolve to the same
synchronous transform function:

```js
import transform, {transform as namedTransform} from '@diplodoc/transform';
// CommonJS: const transform = require('@diplodoc/transform');
```

The synchronous parser factory is available at `@diplodoc/transform/parser`,
public types at `/types`, typed plugin configuration builders at `/configuration`,
and plugins at `/plugins/<name>`. Document environment helpers are available at
`/document`; see [parser reuse and context migration](docs/migrations/document-context.md).
Browser assets have
`/runtime`, `/runtime/base`, `/runtime/yfm-only`, and `/runtime/print` entries;
styles use the equivalent `/styles` entries. Source SCSS is available through
`/scss/*`. Existing `lib/*` and distribution imports remain compatibility aliases.

Node.js 24 or newer is supported. See [ADR-012](docs/ADR/ADR-012-public-module-exports.md)
for the complete export contract, CJS namespace shapes, migration table, and
package verification matrix.
