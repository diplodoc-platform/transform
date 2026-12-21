/**
 * Remove a byte order mark only at the start of a Markdown document.
 * @param source - Decoded document text.
 * @returns The source with at most one leading U+FEFF removed.
 */
export function stripLeadingBom(source: string): string {
    return source.startsWith('\uFEFF') ? source.slice(1) : source;
}

/**
 * Resolve the opt-in general Markdown attributes policy shared by every parser host.
 * @param enabled - Explicit general-attributes setting.
 * @returns Whether the shared parser installs markdown-it-attrs.
 */
export function resolveMarkdownAttrs(enabled?: boolean): boolean {
    return enabled === true;
}
