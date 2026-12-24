import type { RedisLikeAdapter } from './types';

/** Structural type to avoid depending on Bun's type declarations. */
export interface BunRedisLikeClient {
    del: (key: string) => Promise<number>;
    exists: (key: string) => Promise<boolean>;
    getBuffer: (key: string) => Promise<null | Uint8Array>;
    // Must stay generic like Bun's overload; a fixed `buffer: true` signature rejects Bun's own client.
    getdel: <B extends boolean | undefined>(key: string, options: { buffer?: B }) => Promise<(B extends true ? Uint8Array : string) | null>;
    set: (key: string, value: Uint8Array, ...options: string[]) => Promise<null | string>;
    setex: (key: string, seconds: number, value: Uint8Array) => Promise<'OK'>;
    ttl: (key: string) => Promise<number>;
}

/** Requires Bun 1.5.0 or later; older versions ignore the `getdel()` options and corrupt binary values. */
export function createBunRedisAdapter(client: BunRedisLikeClient): Readonly<RedisLikeAdapter> {
    return Object.freeze({
        delete: async (key: string) => await client.del(key),
        getBuffer: async (key: string) => await client.getBuffer(key),
        getBufferAndDelete: async (key: string) => await client.getdel(key, { buffer: true }),
        has: async (key: string) => await client.exists(key),
        setBuffer: async (key: string, value: Uint8Array) => await client.set(key, value) === 'OK' ? 'OK' : undefined,
        async setBufferWithTtl(key: string, ttlSeconds: number, value: Uint8Array) {
            return await client.setex(key, ttlSeconds, value);
        },
        async setBufferWithTtlIfAbsent(key: string, ttlSeconds: number, value: Uint8Array) {
            return await client.set(key, value, 'EX', String(ttlSeconds), 'NX') === 'OK' ? 'OK' : null;
        },
        ttl: async (key: string) => await client.ttl(key),
    });
}
