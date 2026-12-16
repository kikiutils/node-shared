import { LRUCache } from 'lru-cache';
import {
    describe,
    expectTypeOf,
    it,
} from 'vitest';

import { createLruKeyedStore } from '../../../src/storages/lru/keyed-store';

describe('createLruKeyedStore', () => {
    it('should share the caller-owned cache and resolve composite keys for every operation', ({ expect }) => {
        const cache = new LRUCache<string, { name: string }>({ max: 2 });
        const store = createLruKeyedStore(cache)(
            (tenant: string, id: number) => `${tenant}:user:${id}`,
        );

        const user = { name: 'Alice' };

        expectTypeOf(store.getItem).parameters.toEqualTypeOf<[string, number]>();
        expectTypeOf(store.getItem).returns.toEqualTypeOf<null | typeof user>();
        expectTypeOf(store.setItemWithTtl).parameters.toEqualTypeOf<[number, typeof user, string, number]>();
        expect(Object.isFrozen(store)).toBe(true);
        expect(store.resolveKey('acme', 1)).toBe('acme:user:1');
        expect(store.getItem('acme', 1)).toBeNull();
        expect(store.hasItem('acme', 1)).toBe(false);
        expect(store.setItem(user, 'acme', 1)).toBe(true);
        expect(cache.get('acme:user:1')).toBe(user);
        expect(store.getItem('acme', 1)).toBe(user);
        expect(store.setItem(user, 'acme', 1)).toBe(true);
        expect(store.setItem({ name: 'Bob' }, 'acme', 1)).toBe(true);
        expect(store.getItem('acme', 1)).toEqual({ name: 'Bob' });
        expect(store.hasItem('acme', 1)).toBe(true);
        expect(store.removeItem('acme', 1)).toBe(true);
        expect(store.removeItem('acme', 1)).toBe(false);
        expect(store.getItem('acme', 1)).toBeNull();
    });

    it.for([
        0,
        false,
        '',
    ])('should preserve falsy cached value %j rather than treating it as missing', (value, { expect }) => {
        const cache = new LRUCache<string, boolean | number | string>({ max: 1 });
        const store = createLruKeyedStore<boolean | number | string>(cache)((id: string) => id);

        store.setItem(value, 'key');

        expect(store.getItem('key')).toBe(value);
    });

    it('should override the default TTL per item in milliseconds and resolve composite keys', ({ expect }) => {
        let now = 1000;
        const cache = new LRUCache<string, string>({
            max: 2,
            perf: { now: () => now },
            ttl: 5000,
            ttlResolution: 0,
        });

        const store = createLruKeyedStore<string>(cache)(
            (tenant: string, id: number) => `${tenant}:item:${id}`,
        );

        expect(store.setItemWithTtl(1000, 'value', 'acme', 1)).toBe(true);
        expect(cache.get('acme:item:1')).toBe('value');
        expect(store.getItemTtlMilliseconds('acme', 1)).toBe(1000);
        store.setItem('default', 'acme', 2);
        expect(store.getItemTtlMilliseconds('acme', 2)).toBe(5000);

        now += 400;
        expect(store.getItemTtlMilliseconds('acme', 1)).toBe(600);
        now += 601;
        expect(store.getItemTtlMilliseconds('acme', 1)).toBe(-1);
        expect(store.getItem('acme', 1)).toBeNull();
        expect(store.getItemTtlMilliseconds('acme', 1)).toBe(0);
        expect(store.hasItem('acme', 1)).toBe(false);
        expect(store.getItem('acme', 2)).toBe('default');
    });

    it('should return false when the cache does not store the value', ({ expect }) => {
        const cache = new LRUCache<string, string>({
            max: 2,
            maxEntrySize: 1,
            sizeCalculation: (value) => value.length,
        });

        const store = createLruKeyedStore<string | undefined>(cache)((id: string) => id);

        expect(store.setItem('x', 'a')).toBe(true);
        expect(store.setItemWithTtl(1000, 'xx', 'a')).toBe(false);
        expect(store.hasItem('a')).toBe(false);

        expect(store.setItem('x', 'a')).toBe(true);
        expect(store.setItem(undefined, 'a')).toBe(false);
        expect(store.hasItem('a')).toBe(false);
    });

    it('should disable expiry with a zero TTL even when the cache has a default TTL', ({ expect }) => {
        let now = 1000;
        const cache = new LRUCache<string, string>({
            max: 1,
            perf: { now: () => now },
            ttl: 1000,
            ttlResolution: 0,
        });

        const store = createLruKeyedStore<string>(cache)((id: number) => `item:${id}`);
        store.setItemWithTtl(0, 'value', 1);

        now += 1001;
        expect(store.getItemTtlMilliseconds(1)).toBe(Infinity);
        expect(store.getItem(1)).toBe('value');
    });

    it('should apply an explicit TTL to an existing entry even when the cache keeps TTLs on update', ({ expect }) => {
        let now = 1000;
        const cache = new LRUCache<string, string>({
            max: 1,
            noUpdateTTL: true,
            perf: { now: () => now },
            ttl: 1000,
            ttlResolution: 0,
        });

        const store = createLruKeyedStore<string>(cache)((id: number) => `item:${id}`);
        store.setItem('first', 1);
        now += 100;
        store.setItem('second', 1);

        expect(store.getItemTtlMilliseconds(1)).toBe(900);
        store.setItemWithTtl(5000, 'third', 1);

        expect(store.getItemTtlMilliseconds(1)).toBe(5000);
        store.setItemWithTtl(0, 'fourth', 1);
        now += 10_000;

        expect(store.getItemTtlMilliseconds(1)).toBe(Infinity);
        expect(store.getItem(1)).toBe('fourth');
    });

    it.for([
        -1,
        Number.NaN,
    ])('should reject TTL %s instead of storing an expired or never-expiring item', (ttlMilliseconds, { expect }) => {
        const cache = new LRUCache<string, string>({
            max: 1,
            ttl: 1000,
        });

        const store = createLruKeyedStore<string>(cache)((id: string) => id);

        expect(() => store.setItemWithTtl(ttlMilliseconds, 'value', 'a')).toThrow(RangeError);
        expect(cache.has('a')).toBe(false);
    });
});
