import {
    decode,
    encode,
    isNativeAccelerationEnabled,
} from 'msgpackr';

import type {
    RedisLikeAdapter,
    RedisLikeStorage,
} from './types';

// package.json marks this module as having side effects so bundlers preserve the import-time warning.
if (!isNativeAccelerationEnabled) {
    console.warn('Native acceleration not enabled for msgpackr, verify that install finished properly');
}

function assertTtlSeconds(ttlSeconds: number) {
    if (!Number.isSafeInteger(ttlSeconds) || ttlSeconds < 1) throw new RangeError(`ttlSeconds must be a positive safe integer, got ${ttlSeconds}.`);
}

export function createRedisMsgpackStorage(adapter: RedisLikeAdapter): Readonly<RedisLikeStorage> {
    return Object.freeze({
        async getAndRemoveItem<T = unknown>(key: string) {
            const rawValue = await adapter.getBufferAndDelete(key);
            return rawValue ? decode(rawValue) as T : null;
        },
        async getItem<T = unknown>(key: string) {
            const rawValue = await adapter.getBuffer(key);
            return rawValue ? decode(rawValue) as T : null;
        },
        getItemTtlSeconds: async (key: string) => await adapter.ttl(key),
        hasItem: async (key: string) => await adapter.has(key),
        removeItem: async (key: string) => await adapter.delete(key) === 1,
        setItem: async (key: string, value: unknown) => await adapter.setBuffer(key, encode(value)) === 'OK',
        async setItemWithTtl(key: string, ttlSeconds: number, value: unknown) {
            assertTtlSeconds(ttlSeconds);
            return await adapter.setBufferWithTtl(key, ttlSeconds, encode(value)) === 'OK';
        },
        async setItemWithTtlIfAbsent(key: string, ttlSeconds: number, value: unknown) {
            assertTtlSeconds(ttlSeconds);
            return await adapter.setBufferWithTtlIfAbsent(key, ttlSeconds, encode(value)) === 'OK';
        },
    });
}
