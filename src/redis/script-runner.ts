import { hash } from 'node:crypto';

/** @typeParam T - The expected Lua result type, without runtime validation. */
export type RedisScriptRunner<T = unknown> = (keys: readonly string[], args: ReadonlyArray<number | string>) => Promise<
    T
>;

/** Route `SCRIPT LOAD` and `EVALSHA` to the same server for script-cache recovery. */
export interface RedisLikeScriptClient {
    send: (command: string, args: string[]) => Promise<unknown>;
}

/**
 * `maxAttempts` counts all `EVALSHA` attempts per call, including the first.
 * Recovery requires an `Error` whose message starts with the `NOSCRIPT` error code.
 */
export function createRedisScriptRunner<T = unknown>(
    client: RedisLikeScriptClient,
    source: string,
    maxAttempts: number = 3,
): RedisScriptRunner<T> {
    if (!Number.isSafeInteger(maxAttempts) || maxAttempts < 1) {
        throw new RangeError('maxAttempts must be a positive safe integer');
    }

    const digest = hash('sha1', source);
    let inFlightScriptLoad: Promise<unknown> | undefined;

    return async (keys, args) => {
        for (let attempt = 1; ; attempt += 1) {
            try {
                return await client.send(
                    'EVALSHA',
                    [
                        digest,
                        String(keys.length),
                        ...keys,
                        ...args.map(String),
                    ],
                ) as T;
            } catch (error) {
                if (
                    !(error instanceof Error)
                    || !/^NOSCRIPT(?:\s|$)/.test(error.message)
                    || attempt >= maxAttempts
                ) throw error;

                if (inFlightScriptLoad === undefined) {
                    inFlightScriptLoad = client
                        .send(
                            'SCRIPT',
                            [
                                'LOAD',
                                source,
                            ],
                        )
                        .finally(() => inFlightScriptLoad = undefined);
                }

                await inFlightScriptLoad;
            }
        }
    };
}
