import {YAMLException, load} from 'js-yaml';

/**
 * A leading block delimited by thematic breaks is metadata only if empty or a YAML mapping.
 * @param yaml - Text between the delimiters.
 * @param parse - YAML loader with the host's duplicate key policy.
 * @returns Metadata or undefined to keep the entire block as Markdown.
 */
export function parseMetadata(
    yaml: string,
    parse: (source: string) => unknown = load,
): Record<string, unknown> | undefined {
    if (!yaml.trim()) {
        return {};
    }

    let data: unknown;
    try {
        data = parse(yaml);
    } catch (error) {
        if (error instanceof YAMLException) {
            return undefined;
        }
        throw error;
    }

    if (data && typeof data === 'object' && Object.getPrototypeOf(data) === Object.prototype) {
        return data as Record<string, unknown>;
    }

    return undefined;
}

/** Only the native MarkdownIt 13/15 block-rule boundary used by this writer. */
export interface MetaParser {
    core: {
        ruler: {
            before(
                before: string,
                name: string,
                rule: (state: {env: Record<string, unknown>}) => void,
            ): void;
        };
    };
    block: {
        ruler: {
            before(
                before: string,
                name: string,
                rule: (state: MetaState, start: number, end: number) => boolean,
                options: {alt: string[]},
            ): void;
        };
    };
}

interface MetaState {
    src: string;
    bMarks: number[];
    eMarks: number[];
    tShift: number[];
    blkIndent: number;
    line: number;
    env: Record<string, unknown>;
}

const SEP = '---';

/**
 * Register YAML frontmatter rules that write to the supplied document environment.
 * @param md - Minimal core/block rule boundary implemented by native MarkdownIt 13 and 15.
 * @returns No value; the parser receives the environment-aware metadata rules.
 */
export function envMeta(md: MetaParser): void {
    md.core.ruler.before('block', 'document-meta', (state) => {
        state.env.meta ??= {};
    });

    const getLine = (state: MetaState, line: number) =>
        state.src.slice(state.bMarks[line], state.eMarks[line]);

    md.block.ruler.before(
        'code',
        'meta',
        (state, startLine, endLine) => {
            if (startLine !== 0 || state.blkIndent !== 0) {
                return false;
            }
            if (state.tShift[startLine] < 0) {
                return false;
            }
            if (getLine(state, startLine).trim() !== SEP) {
                return false;
            }

            let line = startLine + 1;
            const lines: string[] = [];
            let found = false;

            while (line < endLine) {
                const str = getLine(state, line);
                if (str.trim() === SEP) {
                    found = true;
                    break;
                }
                if (state.tShift[line] < 0) {
                    return false;
                }
                lines.push(str);
                line++;
            }

            if (!found) {
                return false;
            }

            const data = parseMetadata(lines.join('\n'));
            if (!data) {
                return false;
            }

            state.env.meta = data;
            state.line = line + 1;
            return true;
        },
        {alt: []},
    );
}
