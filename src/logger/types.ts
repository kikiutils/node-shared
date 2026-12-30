import type { ExcludeStrict } from 'type-fest';

import type { SafePromise } from '../types';

/** `success` uses the same threshold as `info`. */
export type LoggerLevel = 'debug' | 'error' | 'fatal' | 'info' | 'silent' | 'trace' | 'warn';

export type LoggerMethod = 'success' | ExcludeStrict<LoggerLevel, 'silent'>;

/** Log calls settle after processing even if delivery failed. They do not wait for fsync. */
export interface Logger {
    configure: (options: Pick<LoggerOptions, 'console' | 'icons' | 'prefix' | 'suffix' | 'timestamp'>) => void;
    debug: (...args: unknown[]) => SafePromise<void>;
    error: (...args: unknown[]) => SafePromise<void>;
    fatal: (...args: unknown[]) => SafePromise<void>;
    info: (...args: unknown[]) => SafePromise<void>;
    isLevelEnabled: (level: LoggerLevel | LoggerMethod) => boolean;

    /** `env` restores filtering by `LOG_LEVEL`. */
    setLevel: (level: 'env' | LoggerLevel) => void;
    success: (...args: unknown[]) => SafePromise<void>;
    trace: (...args: unknown[]) => SafePromise<void>;
    warn: (...args: unknown[]) => SafePromise<void>;
}

/** The notification is shallow-frozen. Nested errors can still be mutable. */
export interface LoggerDiagnostic {
    error?: unknown;
    message: string;
    overflowCount?: number;

    /** Same-type notifications suppressed since the previous emitted diagnostic. */
    suppressedCount?: number;
    type: 'closed' | 'console' | 'file' | 'format' | 'invalid-level' | 'overflow' | 'rotation';
}

export interface LoggerOptions {
    /** Diagnostics remain enabled when this is false. */
    console?: boolean;

    icons?: boolean;

    /** Explicit levels override `LOG_LEVEL`. */
    level?: 'env' | LoggerLevel;

    /** Replaces stderr or `console.error`. Calls are rate-limited per type and may overlap. Failures are contained. */
    onError?: (event: Readonly<LoggerDiagnostic>) => void;
    prefix?: string;
    suffix?: string;

    /** A local-time prefix with milliseconds. */
    timestamp?: boolean;
}
