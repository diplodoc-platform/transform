import {describe, expect, it} from 'vitest';
import {convertAccordionToSemanticHtml} from '../src/transform/accordion-semantic';

// Fixture copied from the markup `@diplodoc/tabs-extension` produces for an
// accordion (see `src/plugin/variants/accordion.ts` in that package): a
// `div.yfm-tab` header with `role="tab"` followed by a sibling
// `div.yfm-tab-panel` with `role="tabpanel"`.
const ACCORDION_HTML =
    '<div class="yfm-tabs yfm-tabs_accordion" data-group="g1" data-variant="accordion">' +
    '<div class="yfm-tab yfm-tab-group yfm-tab_active" id="accordion-1-tab" data-id="t1" data-key="first" role="tab" aria-controls="accordion-1" aria-selected="false" tabindex="0" data-active="false">First title</div>' +
    '<div class="yfm-tab-panel" id="accordion-1" role="tabpanel" aria-labelledby="accordion-1-tab" data-title="First title" data-forced-open="true"><p>First body</p></div>' +
    '<div class="yfm-tab yfm-tab-group" id="accordion-2-tab" data-id="t2" data-key="second" role="tab" aria-controls="accordion-2" aria-selected="false" tabindex="-1" data-active="false">Second title</div>' +
    '<div class="yfm-tab-panel" id="accordion-2" role="tabpanel" aria-labelledby="accordion-2-tab" data-title="Second title"><p>Second body</p><div class="nested"><p>Nested</p></div></div>' +
    '</div>';

describe('convertAccordionToSemanticHtml', () => {
    it('rewrites accordion items to details/summary and keeps the open state', () => {
        const result = convertAccordionToSemanticHtml(ACCORDION_HTML);

        expect(result).toContain(
            '<details id="accordion-1" class="yfm-tab yfm-tab-group yfm-tab_active" data-id="t1" data-key="first" open>',
        );
        expect(result).toContain('<summary id="accordion-1-tab">First title</summary>');
        expect(result).toContain(
            '<details id="accordion-2" class="yfm-tab yfm-tab-group" data-id="t2" data-key="second">',
        );
        expect(result).toContain('<summary id="accordion-2-tab">Second title</summary>');
        // The second item is collapsed, so only the first details is open.
        expect(result.match(/<details[^>]* open>/g)).toHaveLength(1);
    });

    it('keeps panel content, including nested elements, and drops tab roles', () => {
        const result = convertAccordionToSemanticHtml(ACCORDION_HTML);

        expect(result).toContain('<p>First body</p>');
        expect(result).toContain('<p>Second body</p>');
        expect(result).toContain('<div class="nested"><p>Nested</p></div>');
        expect(result).not.toContain('role="tab"');
        expect(result).not.toContain('role="tabpanel"');
        expect(result).not.toContain('yfm-tab-panel');
        expect(result).not.toContain('aria-controls');
    });

    it('leaves regular (non-accordion) tabs untouched', () => {
        const tabs =
            '<div class="yfm-tabs"><div class="yfm-tab" role="tab">Tab</div></div>';
        expect(convertAccordionToSemanticHtml(tabs)).toBe(tabs);
    });

    it('returns empty input unchanged', () => {
        expect(convertAccordionToSemanticHtml('')).toBe('');
    });
});
