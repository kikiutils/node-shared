import { Buffer } from 'node:buffer';

import {
    describe,
    expectTypeOf,
    it,
} from 'vitest';

import {
    cryptoMd5,
    cryptoSha1,
    cryptoSha224,
    cryptoSha256,
    cryptoSha384,
    cryptoSha512,
    cryptoSha3224,
    cryptoSha3256,
    cryptoSha3384,
    cryptoSha3512,
    timingSafeEqualStrings,
} from '../src/crypto-hash';

it.for([
    {
        expected: '098f6bcd4621d373cade4e832627b4f6',
        hash: cryptoMd5,
        name: 'cryptoMd5',
    },
    {
        expected: 'a94a8fe5ccb19ba61c4c0873d391e987982fbbd3',
        hash: cryptoSha1,
        name: 'cryptoSha1',
    },
    {
        expected: '90a3ed9e32b2aaf4c61c410eb925426119e1a9dc53d4286ade99a809',
        hash: cryptoSha224,
        name: 'cryptoSha224',
    },
    {
        expected: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
        hash: cryptoSha256,
        name: 'cryptoSha256',
    },
    {
        expected: '768412320f7b0aa5812fce428dc4706b3cae50e02a64caa16a782249bfe8efc4b7ef1ccb126255d196047dfedf17a0a9',
        hash: cryptoSha384,
        name: 'cryptoSha384',
    },
    {
        expected: 'ee26b0dd4af7e749aa1a8ee3c10ae9923f618980772e473f8819a5d4940e0db27ac185f8a0e1d5f84f88bc887fd67b143732c304cc5fa9ad8e6f57f50028a8ff',
        hash: cryptoSha512,
        name: 'cryptoSha512',
    },
    {
        expected: '3797bf0afbbfca4a7bbba7602a2b552746876517a7f9b7ce2db0ae7b',
        hash: cryptoSha3224,
        name: 'cryptoSha3224',
    },
    {
        expected: '36f028580bb02cc8272a9a020f4200e346e276ae664e45ee80745574e2f5ab80',
        hash: cryptoSha3256,
        name: 'cryptoSha3256',
    },
    {
        expected: 'e516dabb23b6e30026863543282780a3ae0dccf05551cf0295178d7ff0f1b41eecb9db3ff219007c4e097260d58621bd',
        hash: cryptoSha3384,
        name: 'cryptoSha3384',
    },
    {
        expected: '9ece086e9bac491fac5c1d1046ca11d737b92a2b2ebd93f005d7b710110c0a678288166e7fbe796883a4f2e9b3ca9f484f521d0ce464345cc1aec96779149c14',
        hash: cryptoSha3512,
        name: 'cryptoSha3512',
    },
])('$name should produce the known hexadecimal digest', ({ expected, hash }, { expect }) => {
    const digest = hash('test');
    expectTypeOf(digest).toEqualTypeOf<string>();
    expect(digest).toBe(expected);
});

describe('crypto hash input and output handling', () => {
    const bytes = Buffer.from('!test!');
    const expected = '098f6bcd4621d373cade4e832627b4f6';

    it.for([
        {
            input: bytes.subarray(1, 5),
            name: 'a Buffer view with an offset',
        },
        {
            input: new DataView(bytes.buffer, bytes.byteOffset + 1, 4),
            name: 'a DataView with an offset',
        },
        {
            input: bytes.buffer.slice(bytes.byteOffset + 1, bytes.byteOffset + 5),
            name: 'an ArrayBuffer',
        },
    ])('should hash the bytes in $name', ({ input }, { expect }) => {
        expect(cryptoMd5(input)).toBe(expected);
    });

    it('should use the requested output encoding', ({ expect }) => {
        const text = cryptoMd5('test', 'base64');
        const bytes = cryptoMd5('test', 'buffer');

        expectTypeOf(text).toEqualTypeOf<string>();
        expectTypeOf(bytes).toEqualTypeOf<Buffer<ArrayBuffer>>();
        expectTypeOf((encoding: 'buffer' | BufferEncoding) => cryptoMd5('test', encoding)).returns.toEqualTypeOf<Buffer<ArrayBuffer> | string>();
        expect(text).toBe('CY9rzUYh03PK3k6DJie09g==');
        expect(bytes).toEqual(Buffer.from(expected, 'hex'));
    });
});

describe('timingSafeEqualStrings', () => {
    it.for([
        {
            a: '9f86d081',
            b: '9f86d081',
            expected: true,
        },
        {
            a: '',
            b: '',
            expected: true,
        },
        {
            a: '9f86d081',
            b: '9f86d082',
            expected: false,
        },
        {
            // Equal UTF-16 lengths but different UTF-8 byte lengths.
            a: 'é',
            b: 'e',
            expected: false,
        },
    ])('should compare $a and $b by their UTF-8 bytes without throwing', (
        {
            a,
            b,
            expected,
        },
        { expect },
    ) => {
        expect(timingSafeEqualStrings(a, b)).toBe(expected);
    });
});
