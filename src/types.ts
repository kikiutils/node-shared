import type { Blob as NodeBlob } from 'node:buffer';

export type BinaryInput = ArrayBuffer | Blob | NodeBlob | Uint8Array;

/** The producer handles rejections so callers can leave the promise unawaited. */
export type SafePromise<T> = Promise<T> & { readonly __safePromise?: true };
