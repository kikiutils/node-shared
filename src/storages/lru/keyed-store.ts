import type { LRUCache } from 'lru-cache';

/**
 * Reads return the cached value by reference. Oversized writes and `undefined` values remove previous values.
 * `getItemTtlMilliseconds` returns `Infinity` for no expiry, `0` for a missing key, and a negative value for an unpurged
 * expired entry. Writing with a TTL of `0` disables expiry.
 * An explicit TTL also replaces an existing entry's TTL when the cache sets `noUpdateTTL`.
 */
export function createLruKeyedStore<D = unknown>(lruInstance: LRUCache<string, NonNullable<D>>) {
    return <P extends unknown[]>(keyFn: (...args: P) => string) => Object.freeze({
        getItem: (...args: P) => lruInstance.get(keyFn(...args)) as D | undefined ?? null,
        getItemTtlMilliseconds: (...args: P) => lruInstance.getRemainingTTL(keyFn(...args)),
        hasItem: (...args: P) => lruInstance.has(keyFn(...args)),
        removeItem: (...args: P) => lruInstance.delete(keyFn(...args)),
        resolveKey: (...args: P) => keyFn(...args),
        setItem: (value: D, ...args: P) => setLruItem(lruInstance, keyFn(...args), value),
        setItemWithTtl(ttlMilliseconds: number, value: D, ...args: P) {
            // lru-cache treats negative TTLs as expired entries and NaN as no expiry.
            if (!(ttlMilliseconds >= 0)) throw new RangeError(`ttlMilliseconds must be a non-negative number, got ${ttlMilliseconds}.`);
            return setLruItem(lruInstance, keyFn(...args), value, ttlMilliseconds);
        },
    });
}

function setLruItem<V extends NonNullable<unknown>>(cache: LRUCache<string, V>, key: string, value: unknown, ttl?: number) {
    const status: LRUCache.Status<string, V> = {};
    cache.set(
        key,
        value as undefined | V,
        ttl === undefined
            ? { status }
            : {
                noUpdateTTL: false,
                status,
                ttl,
            },
    );

    return status.set === 'add' || status.set === 'replace' || status.set === 'update';
}
