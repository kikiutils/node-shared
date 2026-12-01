import { inspect } from 'node:util';

import { formatLoggerParts } from '../../_internals/formatter';
import type { LoggerRecord } from '../../_internals/types';

const inspectOptions = {
    colors: false,
    customInspect: true,
    depth: 6,
    getters: false,
    maxArrayLength: 100,
    maxStringLength: 10_000,
} as const;

export function formatNodeLoggerRecord(
    record: LoggerRecord,
    colors = false,
    onInspectError?: (error: unknown) => void,
) {
    const args = record.args.map((arg) => {
        if (typeof arg === 'string') return arg;
        try {
            return inspect(arg, inspectOptions);
        } catch (error) {
            onInspectError?.(error);
            return '[uninspectable value]';
        }
    });

    return formatLoggerParts(record, colors, args).join(' ');
}
