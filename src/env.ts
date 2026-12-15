import { objectHasOwn } from 'ts-extras';

export class EnvironmentNotFoundError extends Error {
    readonly key: string;

    constructor(key: string) {
        super(`Missing environment variable: ${key}`);
        this.key = key;
        // A literal survives minification, unlike `this.constructor.name`.
        this.name = 'EnvironmentNotFoundError';
    }
}

/** @throws EnvironmentNotFoundError if the environment variable is unset or empty. */
export function getRequiredEnv(key: string) {
    const value = objectHasOwn(process.env, key) ? process.env[key] : undefined;
    if (!value) throw new EnvironmentNotFoundError(key);
    return value;
}
