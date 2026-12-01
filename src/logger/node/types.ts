import type { PathLike } from '../../classes/path';
import type {
    Logger,
    LoggerOptions,
} from '../types';

/**
 * Size limits use positive integers with a B, K, M, or G suffix in binary units.
 * Time rotation follows local calendar boundaries.
 */
export type LoggerRotationOptions = {
    compress?: boolean;

    /** Number of historical files, excluding the active file. */
    maxFiles?: number;

    /** Maximum combined size of historical files. */
    maxTotalSize?: string;
} & (
  | {
      interval: 'daily' | 'hourly';
      maxFileSize?: string;
  }
  | {
      interval?: 'daily' | 'hourly';
      maxFileSize: string;
  }
);

export interface LoggerFileOptions {
    /** Includes bytes already submitted to the stream. Overload drops the newest file record. */
    maxPendingBytes?: number;

    /**
     * Resolved once at creation. The file is opened in append mode and must have a single writer: another logger or
     * process writing or rotating the same path can lose records.
     */
    path: PathLike;

    rotate?: false | LoggerRotationOptions;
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
