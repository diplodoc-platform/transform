import type {Logger} from './log-core';

import {createSanitizer} from './sanitize-core';
import {cssAdapter} from './css/adapter';

/**
 * Bind the sanitizer to an explicitly selected diagnostic sink.
 * @param logger - Selected document or explicit compatibility sink.
 * @returns The unchanged sanitizer policy bound to that sink.
 */
export function sanitizersForLogger(logger: Logger) {
    return createSanitizer(cssAdapter, logger);
}
