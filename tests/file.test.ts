import { Buffer } from 'node:buffer';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

import {
    describe,
    it,
} from 'vitest';

import { getFileMimeType } from '../src/file';

const jpeg = await readFile(new URL('./fixtures/image.jpg', import.meta.url));
const paddedJpeg = Buffer.concat([
    Buffer.from('prefix'),
    jpeg,
    Buffer.from('suffix'),
]);

const otherRealmBytes = runInNewContext('Uint8Array') as Uint8ArrayConstructor;
const arrayBuffer = async () => new ArrayBuffer(0);

describe('getFileMimeType', () => {
    it.for([
        {
            input: jpeg,
            name: 'Buffer',
        },
        {
            input: Uint8Array.from(jpeg).buffer,
            name: 'ArrayBuffer',
        },
        {
            input: Object.assign(Uint8Array.from(jpeg), { arrayBuffer }),
            name: 'Uint8Array with an arrayBuffer method',
        },
        {
            input: new Uint8Array(paddedJpeg.buffer, paddedJpeg.byteOffset + 6, jpeg.length),
            name: 'offset Uint8Array',
        },
        {
            input: otherRealmBytes.from(jpeg).buffer,
            name: 'ArrayBuffer from another realm',
        },
        {
            input: Object.assign(otherRealmBytes.from(jpeg).buffer, { arrayBuffer }),
            name: 'ArrayBuffer from another realm with an arrayBuffer method',
        },
        {
            input: Object.assign(otherRealmBytes.from(paddedJpeg).subarray(6, 6 + jpeg.length), { arrayBuffer }),
            name: 'offset Uint8Array from another realm with an arrayBuffer method',
        },
        {
            input: new Blob([jpeg]),
            name: 'Blob',
        },
        {
            input: new File([jpeg], 'wrong-extension.png', { type: 'image/png' }),
            name: 'File with misleading metadata',
        },
    ])('should detect JPEG content from $name', async ({ input }, { expect }) => await expect(getFileMimeType(input)).resolves.toBe('image/jpeg'));

    it.for([
        {
            input: Buffer.from('plain text'),
            name: 'Buffer',
        },
        {
            input: new Blob(['plain text']),
            name: 'Blob',
        },
    ])('should return undefined for unrecognized $name content', async ({ input }, { expect }) => {
        await expect(getFileMimeType(input)).resolves.toBeUndefined();
    });

    it.for([
        {
            bytes: Uint8Array,
            name: 'Uint8Array',
        },
        {
            bytes: otherRealmBytes,
            name: 'Uint8Array from another realm',
        },
    ])('should return undefined for a detached $name', async ({ bytes }, { expect }) => {
        const input = bytes.from(jpeg);
        input.buffer.transfer();
        await expect(getFileMimeType(input)).resolves.toBeUndefined();
    });
});
