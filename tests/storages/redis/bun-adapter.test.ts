import {
    describe,
    it,
    vi,
} from 'vitest';

import type { BunRedisLikeClient } from '../../../src/storages/redis/bun-adapter';
import { createBunRedisAdapter } from '../../../src/storages/redis/bun-adapter';

function createClient(overrides: Partial<BunRedisLikeClient> = {}) {
    return {
        del: vi.fn(async () => 1),
        exists: vi.fn(async () => true),
        getBuffer: vi.fn(async () => null),
        getdel: vi.fn(async () => null),
        set: vi.fn(async () => 'OK'),
        setex: vi.fn(async () => 'OK' as const),
        ttl: vi.fn(async () => 60),
        ...overrides,
    } satisfies BunRedisLikeClient;
}

describe('createBunRedisAdapter', () => {
    it('should request the raw bytes when reading and deleting', async ({ expect }) => {
        const value = Uint8Array.of(0x00, 0xFF, 0xD8);
        // Mocks cannot infer the generic reply type.
        const getdel = vi.fn<() => Promise<never>>().mockResolvedValueOnce(value as never).mockResolvedValueOnce(null as never);
        const client = createClient({ getdel });
        const adapter = createBunRedisAdapter(client);

        await expect(adapter.getBufferAndDelete('key')).resolves.toEqual(Uint8Array.of(0x00, 0xFF, 0xD8));
        await expect(adapter.getBufferAndDelete('missing')).resolves.toBeNull();
        expect(getdel).toHaveBeenCalledWith('key', { buffer: true });
    });

    it('should write with EX and NX and map a rejected NX write to null', async ({ expect }) => {
        const client = createClient({ set: vi.fn<BunRedisLikeClient['set']>().mockResolvedValueOnce('OK').mockResolvedValueOnce(null) });
        const adapter = createBunRedisAdapter(client);
        const value = Uint8Array.of(1);

        await expect(adapter.setBufferWithTtlIfAbsent('key', 60, value)).resolves.toBe('OK');
        await expect(adapter.setBufferWithTtlIfAbsent('key', 60, value)).resolves.toBeNull();
        expect(client.set).toHaveBeenCalledWith('key', value, 'EX', '60', 'NX');
    });

    it('should map plain and TTL writes to the matching client commands', async ({ expect }) => {
        const client = createClient({ set: vi.fn<BunRedisLikeClient['set']>().mockResolvedValueOnce('OK').mockResolvedValueOnce(null) });
        const adapter = createBunRedisAdapter(client);
        const value = Uint8Array.of(1);

        await expect(adapter.setBuffer('key', value)).resolves.toBe('OK');
        await expect(adapter.setBuffer('key', value)).resolves.toBeUndefined();
        expect(client.set).toHaveBeenCalledWith('key', value);

        await expect(adapter.setBufferWithTtl('key', 30, value)).resolves.toBe('OK');
        expect(client.setex).toHaveBeenCalledWith('key', 30, value);
    });
});
