/**
 * Semantic dropdown output for transform.
 *
 * The dropdown markup itself is produced by `@diplodoc/tabs-extension`
 * (see `src/plugin/variants/dropdown.ts` in that package): a container
 * with `data-variant="dropdown"`, a `div.yfm-tabs-dropdown-select` showing
 * the active tab title, a `div.yfm-tabs-dropdown-menu` with a `div.yfm-tab`
 * per tab, and a sibling `div.yfm-tab-panel` per tab.
 *
 * This helper rewrites that markup to a native `<select>` with an
 * `<option>` per tab, so the control gets the keyboard support, the
 * assistive-technology support and the semantics of the native element
 * for free. The panels are left untouched: the `<select>` replaces the
 * display div and the menu only, and it keeps the `yfm-tabs-dropdown-select`
 * class plus the container's `data-groups`, so existing styles and the
 * tabs runtime can still target it. A tab title becomes the option label
 * (any markup inside it is stripped, because `<option>` cannot hold HTML),
 * and the tab's `data-key` (or `data-id`) becomes the option value, so the
 * runtime can still tell which tab the user picked.
 *
 * The helper is intentionally not wired into the main transform pipeline
 * yet: it is a post-processing helper, like the accordion helper in this
 * folder, for the tabs runtime to adopt once the `<select>` change event
 * is handled there.
 */

const DROPDOWN_CONTAINER_CLASSNAME = 'yfm-tabs-dropdown';
const DROPDOWN_SELECT_CLASSNAME = 'yfm-tabs-dropdown-select';
const DROPDOWN_MENU_CLASSNAME = 'yfm-tabs-dropdown-menu';
const TAB_CLASSNAME = 'yfm-tab';
const TAB_ACTIVE_CLASSNAME = 'yfm-tab_active';

type Attr = {name: string; value: string | null};

function parseAttrs(tag: string): Attr[] {
    const attrs: Attr[] = [];
    const regex =
        /([A-Za-z_:][\w:.-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(tag)) !== null) {
        const name = match[1];
        if (name === 'div') {
            continue;
        }
        attrs.push({
            name,
            value: match[2] ?? match[3] ?? match[4] ?? null,
        });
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
    return value
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function escapeText(value: string): string {
    return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function stripTags(value: string): string {
    return value.replace(/<[^>]*>/g, '');
}

function renderAttrs(attrs: Attr[]): string {
    return attrs
        .map(({name, value}) => (value === null ? ` ${name}` : ` ${name}="${escapeAttr(value)}"`))
        .join('');
}

function isDropdownContainer(attrs: Attr[]): boolean {
    return (
        classList(attrs).includes(DROPDOWN_CONTAINER_CLASSNAME) ||
        getAttr(attrs, 'data-variant') === 'dropdown'
    );
}

function isActiveTab(attrs: Attr[]): boolean {
    return (
        classList(attrs).includes(TAB_ACTIVE_CLASSNAME) ||
        getAttr(attrs, 'aria-selected') === 'true' ||
        getAttr(attrs, 'data-active') === 'true'
    );
}

type DropdownOption = {
    value: string;
    label: string;
    selected: boolean;
    id?: string;
    key?: string;
};

function renderSelect(options: DropdownOption[], groups: string | undefined): string {
    if (options.length === 0) {
        return '';
    }
    if (!options.some((option) => option.selected)) {
        options[0].selected = true;
    }
    const selectAttrs: Attr[] = [{name: 'class', value: DROPDOWN_SELECT_CLASSNAME}];
    if (groups) {
        selectAttrs.push({name: 'data-groups', value: groups});
    }
    const optionsHtml = options
        .map((option) => {
            const optionAttrs: Attr[] = [{name: 'value', value: option.value}];
            if (option.id) {
                optionAttrs.push({name: 'data-id', value: option.id});
            }
            if (option.key) {
                optionAttrs.push({name: 'data-key', value: option.key});
            }
            if (option.selected) {
                optionAttrs.push({name: 'selected', value: null});
            }
            return `<option${renderAttrs(optionAttrs)}>${escapeText(option.label)}</option>`;
        })
        .join('');
    return `<select${renderAttrs(selectAttrs)}>${optionsHtml}</select>`;
}

export function convertDropdownToSemanticHtml(html: string): string {
    if (!html || !html.includes(DROPDOWN_CONTAINER_CLASSNAME)) {
        return html;
    }

    const chunks = html.match(/<[^>]*>|[^<]+/g) ?? [];
    const out: string[] = [];

    let inDropdown = false;
    let containerDepth = 0;
    let containerGroups: string | undefined;
    let selectEmitted = false;

    let inDisplay = false;
    let displayDepth = 0;
    let displayAttrs: Attr[] = [];
    let displayText = '';

    let inMenu = false;
    let menuDepth = 0;
    let options: DropdownOption[] = [];

    let inTab = false;
    let tabDepth = 0;
    let currentTab: DropdownOption | null = null;
    let currentText = '';

    for (const chunk of chunks) {
        if (!chunk.startsWith('<')) {
            if (inTab) {
                currentText += chunk;
            } else if (inDisplay) {
                displayText += chunk;
            } else if (!inMenu) {
                out.push(chunk);
            }
            continue;
        }

        const closing = chunk.startsWith('</');
        const nameMatch = chunk.match(/^<\/?([A-Za-z][^\s/>]*)/);
        const tag = nameMatch ? nameMatch[1].toLowerCase() : '';
        const selfClosing = /\/\s*>$/.test(chunk);

        if (closing) {
            if (inTab) {
                if (tag !== 'div') {
                    continue;
                }
                tabDepth -= 1;
                menuDepth -= 1;
                containerDepth -= 1;
                if (tabDepth === 0) {
                    inTab = false;
                    if (currentTab) {
                        currentTab.label = stripTags(currentText).trim();
                        options.push(currentTab);
                        currentTab = null;
                    }
                }
                continue;
            }
            if (inMenu) {
                if (tag !== 'div') {
                    continue;
                }
                menuDepth -= 1;
                containerDepth -= 1;
                if (menuDepth === 0) {
                    inMenu = false;
                    const selectHtml = renderSelect(options, containerGroups);
                    if (selectHtml) {
                        out.push(selectHtml);
                        selectEmitted = true;
                    }
                    options = [];
                }
                continue;
            }
            if (inDisplay) {
                if (tag !== 'div') {
                    continue;
                }
                displayDepth -= 1;
                containerDepth -= 1;
                if (displayDepth === 0) {
                    inDisplay = false;
                }
                continue;
            }
            if (inDropdown && tag === 'div') {
                containerDepth -= 1;
                if (containerDepth === 0) {
                    if (!selectEmitted && displayAttrs.length > 0) {
                        out.push(
                            `<div${renderAttrs(displayAttrs)}>${escapeText(displayText)}</div>`,
                        );
                    }
                    inDropdown = false;
                    selectEmitted = false;
                    containerGroups = undefined;
                    displayAttrs = [];
                    displayText = '';
                }
                out.push(chunk);
                continue;
            }
            out.push(chunk);
            continue;
        }

        if (selfClosing) {
            if (!inTab && !inMenu && !inDisplay) {
                out.push(chunk);
            }
            continue;
        }

        const attrs = parseAttrs(chunk);
        const classes = classList(attrs);

        if (inTab) {
            if (tag === 'div') {
                tabDepth += 1;
                menuDepth += 1;
                containerDepth += 1;
            }
            continue;
        }

        if (inMenu) {
            if (tag === 'div' && classes.includes(TAB_CLASSNAME)) {
                inTab = true;
                tabDepth = 1;
                menuDepth += 1;
                containerDepth += 1;
                const id = getAttr(attrs, 'data-id');
                const key = getAttr(attrs, 'data-key');
                currentTab = {
                    value: key ?? id ?? '',
                    label: '',
                    selected: isActiveTab(attrs),
                    id,
                    key,
                };
                currentText = '';
                continue;
            }
            if (tag === 'div') {
                menuDepth += 1;
                containerDepth += 1;
            }
            continue;
        }

        if (inDisplay) {
            if (tag === 'div') {
                displayDepth += 1;
                containerDepth += 1;
            }
            continue;
        }

        if (inDropdown) {
            if (tag === 'div' && classes.includes(DROPDOWN_SELECT_CLASSNAME)) {
                inDisplay = true;
                displayDepth = 1;
                containerDepth += 1;
                displayAttrs = attrs;
                displayText = '';
                continue;
            }
            if (tag === 'div' && classes.includes(DROPDOWN_MENU_CLASSNAME)) {
                inMenu = true;
                menuDepth = 1;
                containerDepth += 1;
                options = [];
                continue;
            }
            if (tag === 'div') {
                containerDepth += 1;
            }
            out.push(chunk);
            continue;
        }

        if (tag === 'div' && isDropdownContainer(attrs)) {
            inDropdown = true;
            containerDepth = 1;
            containerGroups = getAttr(attrs, 'data-groups');
            selectEmitted = false;
            out.push(chunk);
            continue;
        }

        out.push(chunk);
    }

    return out.join('');
}
