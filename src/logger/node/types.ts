import type { PathLike } from '../../classes/path';
import type {
    Logger,
    LoggerOptions,
} from '../types';

export interface LoggerFileOptions {
    /** Includes bytes already submitted to the stream. Overload drops the newest file record. */
    maxPendingBytes?: number;

    /** Resolved once and opened for append. Use a single writer to avoid losing records during rotation. */
    path: PathLike;

    /**
     * Rotation is on unless `false`, so file output requires the optional `rotating-file-stream` peer by default.
     * On Windows, a failed rename (e.g. another process holds the active file without delete sharing) disables file output permanently.
     */
    rotate?: false | LoggerRotationOptions;
}

/**
 * Size limits use positive integers with a B, K, M, or G suffix in binary units.
 * Time rotation follows local calendar boundaries.
 */
export interface LoggerRotationOptions {
    /** Gzips history files; defaults to true. */
    compress?: boolean;

    interval?: 'daily' | 'hourly';

    /** Defaults to 30. Number of historical files, excluding the active file. */
    maxFiles?: number;

    /** Defaults to `'10M'`, also when `interval` is set, so a single period cannot grow without bound. */
    maxFileSize?: string;

    /** Maximum combined size of historical files. */
    maxTotalSize?: string;
}

export interface NodeLogger extends Logger {
    /**
     * Stops accepting records and waits for accepted writes. A stalled stdout or stderr reader delays completion.
     * Call explicitly on shutdown because the logger installs no signal handlers.
     */
    close: () => Promise<void>;

    /** A fresh, frozen file-output snapshot. */
    getStats: () => Readonly<NodeLoggerStats>;
}

export interface NodeLoggerOptions extends LoggerOptions {
    file?: false | LoggerFileOptions;
}

export interface NodeLoggerStats {
    /**
     * Counts the failure that disables file output and rotation cleanup warnings.
     * `rotating-file-stream` treats short writes as successful, so a nearly full disk can truncate a record unnoticed.
     */
    errorEventCount: number;

    /** Accepted or later records that were not written because file output failed. */
    failedCount: number;
    overflowCount: number;

    pendingBytes: number;
}
