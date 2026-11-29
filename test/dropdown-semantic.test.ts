import {describe, expect, it} from 'vitest';
import {convertDropdownToSemanticHtml} from '../src/transform/dropdown-semantic';

// Fixture copied from the markup `@diplodoc/tabs-extension` produces for a
// dropdown (see `src/plugin/variants/dropdown.ts` in that package): a
// `div.yfm-tabs-dropdown-select` with the active tab title, a
// `div.yfm-tabs-dropdown-menu` with a `div.yfm-tab` per tab, followed by a
// sibling `div.yfm-tab-panel` per tab.
const DROPDOWN_HTML =
    '<div class="yfm-tabs yfm-tabs-dropdown" data-groups="g1" data-variant="dropdown">' +
    '<div class="yfm-tabs-dropdown-select">First title</div>' +
    '<div class="yfm-tabs-dropdown-menu">' +
    '<div class="yfm-tab yfm-tab-group yfm-tab_active" id="dropdown-1-tab" data-id="t1" data-key="first" role="tab" aria-controls="dropdown-1" aria-selected="true" tabindex="0" data-active="true">First title</div>' +
    '<div class="yfm-tab yfm-tab-group" id="dropdown-2-tab" data-id="t2" data-key="second" role="tab" aria-controls="dropdown-2" aria-selected="false" tabindex="0" data-active="false">Second title</div>' +
    '</div>' +
    '<div class="yfm-tab-panel" id="dropdown-1" role="tabpanel" aria-labelledby="dropdown-1-tab" data-title="First title"><p>First body</p></div>' +
    '<div class="yfm-tab-panel" id="dropdown-2" role="tabpanel" aria-labelledby="dropdown-2-tab" data-title="Second title"><p>Second body</p></div>' +
    '</div>';

describe('convertDropdownToSemanticHtml', () => {
    it('rewrites the dropdown menu to a native select and keeps the active tab selected', () => {
        const result = convertDropdownToSemanticHtml(DROPDOWN_HTML);

        expect(result).toContain(
            '<select class="yfm-tabs-dropdown-select" data-groups="g1"><option value="first" data-id="t1" data-key="first" selected>First title</option><option value="second" data-id="t2" data-key="second">Second title</option></select>',
        );
        expect(result).not.toContain('yfm-tabs-dropdown-menu');
        expect(result).not.toContain('<div class="yfm-tabs-dropdown-select">');
        expect(result).not.toContain('role="tab"');
        expect(result).not.toContain('yfm-tab_active');
    });

    it('keeps panel content and marks the first option selected when no tab is active', () => {
        const inactive = DROPDOWN_HTML.replace(' yfm-tab_active', '')
            .replace('aria-selected="true"', 'aria-selected="false"')
            .replace('data-active="true"', 'data-active="false"');
        const result = convertDropdownToSemanticHtml(inactive);

        expect(result).toContain('<p>First body</p>');
        expect(result).toContain('<p>Second body</p>');
        expect(result).toContain(
            '<option value="first" data-id="t1" data-key="first" selected>First title</option>',
        );
        expect(result).toContain(
            '<option value="second" data-id="t2" data-key="second">Second title</option>',
        );
    });

    it('leaves regular (non-dropdown) tabs untouched', () => {
        const tabs = '<div class="yfm-tabs"><div class="yfm-tab" role="tab">Tab</div></div>';
        expect(convertDropdownToSemanticHtml(tabs)).toBe(tabs);
    });

    it('returns empty input unchanged', () => {
        expect(convertDropdownToSemanticHtml('')).toBe('');
    });
});
