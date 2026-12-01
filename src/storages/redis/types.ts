/** Backend failures reject the returned promises. */
export interface RedisLikeAdapter {
    delete: (key: string) => Promise<number>;

    getBuffer: (key: string) => Promise<null | Uint8Array>;

    /** Reads and deletes the key in one atomic operation. */
    getBufferAndDelete: (key: string) => Promise<null | Uint8Array>;

    has: (key: string) => Promise<boolean>;

    setBuffer: (key: string, value: Uint8Array) => Promise<'OK' | void>;

    setBufferWithTtl: (key: string, ttlSeconds: number, value: Uint8Array) => Promise<'OK' | void>;

    /** Checks for absence and writes atomically, as with Redis `SET ... NX`. */
    setBufferWithTtlIfAbsent: (key: string, ttlSeconds: number, value: Uint8Array) => Promise<'OK' | null | void>;

    /** Resolves to the remaining TTL in seconds, `-1` for no expiry, or `-2` for a missing key. */
    ttl: (key: string) => Promise<number>;
}

/**
 * Operations reject on backend or serialization failure. Read type arguments are unchecked.
 * Writes resolve to whether the backend acknowledges the write.
 */
export interface RedisLikeStorage {
    /** Reads and removes the key atomically before deserialization. A malformed value is still consumed. */
    getAndRemoveItem: <T = unknown>(key: string) => Promise<null | T>;

    getItem: <T = unknown>(key: string) => Promise<null | T>;

    getItemTtlSeconds: (key: string) => Promise<number>;

    hasItem: (key: string) => Promise<boolean>;

    removeItem: (key: string) => Promise<boolean>;

    setItem: (key: string, value: unknown) => Promise<boolean>;

    setItemWithTtl: (key: string, ttlSeconds: number, value: unknown) => Promise<boolean>;

    /** Uses the adapter's atomic check and write. */
    setItemWithTtlIfAbsent: (key: string, ttlSeconds: number, value: unknown) => Promise<boolean>;
}
