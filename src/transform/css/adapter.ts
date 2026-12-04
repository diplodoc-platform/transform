import type {CssAdapter} from '../sanitize-core';

// The main css entry pulls in Node.js modules for source maps.
// Import the parser and default CSS printer directly to keep those modules out of browser builds.
import parse from 'css/lib/parse/index.js';
import Compiler from 'css/lib/stringify/identity.js';

export const cssAdapter: CssAdapter = {
    parse,
    stringify: (stylesheet) => new Compiler().compile(stylesheet),
};
