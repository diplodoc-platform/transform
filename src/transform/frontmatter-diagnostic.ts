/**
 * Only inspect failed parses. One known field or multiple mapping entries suggest metadata.
 * @param yaml - Text between the delimiters.
 * @param line - Zero-based YAML error line, sometimes past the last line at EOF.
 * @returns One-based document line, or undefined for ordinary Markdown.
 */
export function possibleFrontMatterLine(yaml: string, line: number): number | undefined {
    const lines = yaml.split('\n');
    while (lines.length > 1 && !lines[lines.length - 1].trim()) {
        lines.pop();
    }
    let fields = 0;
    for (const row of lines) {
        const key = /^([\w.-]+):(?:\s|$)/.exec(row)?.[1];
        if (!key) {
            // A field inside a Markdown example does not make the block metadata.
            if (!fields && !/^\s*(?:#|$)/.test(row)) {
                return undefined;
            }
            continue;
        }
        fields++;
        if (fields > 1 || /^(?:title|description|keywords|metadata|vcsPath)$/.test(key)) {
            return Math.min(line, lines.length - 1) + 2;
        }
    }

    return undefined;
}
