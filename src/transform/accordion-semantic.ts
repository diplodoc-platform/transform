/**
 * Semantic accordion output for transform.
 *
 * The accordion markup itself is produced by `@diplodoc/tabs-extension`
 * (`src/plugin/variants/accordion.ts` there): a `div.yfm-tabs_accordion`
 * container whose items are a `div.yfm-tab` header (`role="tab"`) followed
 * by a sibling `div.yfm-tab-panel` (`role="tabpanel"`). This module is the
 * transform-side step that rewrites that markup to native HTML:
 *
 *   <details><summary>Title</summary>Panel content</details>
 *
 * Expanded/collapsed state is preserved: an item whose header carries the
 * active class is emitted with the `open` attribute, matching the
 * `data-forced-open` panel in the source markup. Regular (non-accordion)
 * tabs are left untouched, as is every other element. The container itself
 * stays a `div` so existing `yfm-tabs` layout classes keep applying.
 *
 * Note for reviewers: the CSS in `@diplodoc/tabs-extension` still targets
 * the old `div` selectors, so a follow-up there is needed for the new
 * elements to be styled identically. This draft only changes the HTML
 * transform produces in this repository.
 */

export const ACCORDION_CONTAINER_CLASSNAME = 'yfm-tabs_accordion';
export const ACCORDION_TAB_CLASSNAME = 'yfm-tab';
export const ACCORDION_PANEL_CLASSNAME = 'yfm-tab-panel';

type Attr = {name: string; value: string | null};

function parseAttrs(tag: string): Attr[] {
    const attrs: Attr[] = [];
    const body = tag.replace(/^<\/?[^\s>]+/, '').replace(/\/?>$/, '');
    const re = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
    let match: RegExpExecArray | null;
    while ((match = re.exec(body)) !== null) {
        attrs.push({name: match[1], value: match[2] ?? match[3] ?? match[4] ?? null});
    }
    return attrs;
}

function getAttr(attrs: Attr[], name: string): string | undefined {
    return attrs.find((attr) => attr.name === name)?.value ?? undefined;
}

function classList(attrs: Attr[]): string[] {
    return (getAttr(attrs, 'class') ?? '').split(/\s+/).filter(Boolean);
}

function escapeAttr(value: string): string {
    return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function renderAttrs(pairs: [string, string | null][]): string {
    return pairs
        .map(([name, value]) => (value === null ? ` ${name}` : ` ${name}="${escapeAttr(value)}"`))
        .join('');
}

/**
 * Rewrite accordion `div` markup in `html` to `<details>/<summary>`.
 * Input without an accordion container is returned unchanged.
 */
export function convertAccordionToSemanticHtml(html: string): string {
    if (!html || !html.includes(ACCORDION_CONTAINER_CLASSNAME)) return html;

    const chunks = html.match(/<[^>]*>|[^<]+/g) ?? [];
    const out: string[] = [];
    let inAccordion = false;
    let containerDepth = 0;
    let inTab = false;
    let inPanel = false;
    let panelDepth = 0;

    for (const chunk of chunks) {
        if (!chunk.startsWith('<')) {
            out.push(chunk);
            continue;
        }

        const closing = chunk.startsWith('</');
        const nameMatch = chunk.match(/^<\/?([A-Za-z][^\s/>]*)/);
        const tag = nameMatch ? nameMatch[1].toLowerCase() : '';
        const selfClosing = /\/>\s*$/.test(chunk);

        if (closing) {
            if (inAccordion && tag === 'div') {
                if (inTab) {
                    out.push('</summary>');
                    inTab = false;
                    containerDepth -= 1;
                    continue;
                }
                if (inPanel) {
                    if (panelDepth === 1) {
                        out.push('</details>');
                        inPanel = false;
                        panelDepth = 0;
                        containerDepth -= 1;
                        continue;
                    }
                    panelDepth -= 1;
                    containerDepth -= 1;
                    out.push(chunk);
                    continue;
                }
                if (containerDepth === 1) {
                    out.push(chunk);
                    inAccordion = false;
                    containerDepth = 0;
                    continue;
                }
                containerDepth -= 1;
                out.push(chunk);
                continue;
            }
            out.push(chunk);
            continue;
        }

        if (selfClosing) {
            out.push(chunk);
            continue;
        }

        const attrs = parseAttrs(chunk);
        const classes = classList(attrs);

        if (!inAccordion && tag === 'div' && classes.includes(ACCORDION_CONTAINER_CLASSNAME)) {
            inAccordion = true;
            containerDepth = 1;
            out.push(chunk);
            continue;
        }

        if (inAccordion && tag === 'div') {
            const isPanel = classes.includes(ACCORDION_PANEL_CLASSNAME);
            const isTab =
                !isPanel &&
                classes.includes(ACCORDION_TAB_CLASSNAME) &&
                getAttr(attrs, 'role') === 'tab';

            if (isTab && !inTab && !inPanel) {
                const panelId = getAttr(attrs, 'aria-controls');
                const tabId = getAttr(attrs, 'id');
                const classValue = getAttr(attrs, 'class');
                const isOpen =
                    classes.some((name) => name === 'active' || name.endsWith('_active')) ||
                    getAttr(attrs, 'data-active') === 'true';
                const detailsAttrs: [string, string | null][] = [];
                if (panelId) detailsAttrs.push(['id', panelId]);
                if (classValue) detailsAttrs.push(['class', classValue]);
                const dataId = getAttr(attrs, 'data-id');
                if (dataId) detailsAttrs.push(['data-id', dataId]);
                const dataKey = getAttr(attrs, 'data-key');
                if (dataKey) detailsAttrs.push(['data-key', dataKey]);
                if (isOpen) detailsAttrs.push(['open', null]);
                const summaryAttrs: [string, string | null][] = [];
                if (tabId) summaryAttrs.push(['id', tabId]);
                out.push(`<details${renderAttrs(detailsAttrs)}>`);
                out.push(`<summary${renderAttrs(summaryAttrs)}>`);
                inTab = true;
                containerDepth += 1;
                continue;
            }

            if (isPanel && !inPanel) {
                inPanel = true;
                panelDepth = 1;
                containerDepth += 1;
                continue;
            }

            containerDepth += 1;
            if (inPanel) panelDepth += 1;
            out.push(chunk);
            continue;
        }

        out.push(chunk);
    }

    return out.join('');
}

export default convertAccordionToSemanticHtml;
