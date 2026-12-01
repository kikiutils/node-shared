import {
    fileTypeFromBlob,
    fileTypeFromBuffer,
} from 'file-type';

import type { BinaryInput } from './types';

/**
 * A MIME match identifies a binary signature. Blob reads are incremental with no fixed byte limit.
 */
export async function getFileMimeType(input: BinaryInput) {
    let result;
    // file-type checks instanceof in its own realm.
    if (input instanceof Uint8Array || input instanceof ArrayBuffer) {
        result = await fileTypeFromBuffer(input);
    } else if (ArrayBuffer.isView(input)) {
        // A detached view has zero length and cannot be wrapped in a new view.
        if (input.byteLength === 0) return undefined;
        result = await fileTypeFromBuffer(new Uint8Array(input.buffer, input.byteOffset, input.byteLength));
    } else if (input instanceof Blob || !isArrayBuffer(input)) {
        // The tokenizer only needs size, slice, and arrayBuffer. Node and DOM Blob stream typings differ.
        result = await fileTypeFromBlob(input as Blob);
    } else {
        result = await fileTypeFromBuffer(new Uint8Array(input));
    }

    return result?.mime.toLowerCase();
}

function isArrayBuffer(input: object): input is ArrayBuffer {
    // The native getter checks the ArrayBuffer brand across realms.
    try {
        Reflect.get(ArrayBuffer.prototype, 'byteLength', input);
        return true;
    } catch {
        return false;
    }
}
