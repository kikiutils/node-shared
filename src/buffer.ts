import { Buffer } from 'node:buffer';
import {
    isArrayBuffer,
    isUint8Array,
} from 'node:util/types';

import type { BinaryInput } from './types';

/** `ArrayBuffer` and `Uint8Array` inputs share their backing memory with the result. */
export async function toBuffer(input: BinaryInput) {
    if (Buffer.isBuffer(input)) return input;
    if (isArrayBuffer(input)) return Buffer.from(input);
    if (isUint8Array(input)) return Buffer.from(input.buffer, input.byteOffset, input.byteLength);
    if (typeof input.arrayBuffer === 'function') return Buffer.from(await input.arrayBuffer());
    throw new TypeError('The provided input is not a supported binary type (Blob, Buffer, File, ArrayBuffer, or Uint8Array).');
}
