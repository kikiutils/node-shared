import {
    describe,
    it,
    vi,
} from 'vitest';

import {
    EnvironmentNotFoundError,
    getRequiredEnv,
} from '../src/env';

describe('class EnvironmentNotFoundError', () => {
    it('should expose the missing key and a recognizable Error name and message', ({ expect }) => {
        const error = new EnvironmentNotFoundError('TEST_KEY');

        expect(error).toBeInstanceOf(Error);
        expect(error.name).toBe('EnvironmentNotFoundError');
        expect(error.message).toBe('Missing environment variable: TEST_KEY');
        expect(error.key).toBe('TEST_KEY');
    });
});

describe('getRequiredEnv', () => {
    it('should return a non-empty value', ({ expect }) => {
        vi.stubEnv('KIKIUTILS_TEST_VALUE', 'value');

        expect(getRequiredEnv('KIKIUTILS_TEST_VALUE')).toBe('value');
    });

    it('should reject an empty variable', ({ expect }) => {
        vi.stubEnv('KIKIUTILS_TEST_VALUE', '');

        expect(() => getRequiredEnv('KIKIUTILS_TEST_VALUE')).toThrow(new EnvironmentNotFoundError('KIKIUTILS_TEST_VALUE'));
    });

    it.for([
        'KIKIUTILS_TEST_VALUE',
        'constructor',
        '__proto__',
    ])('should reject an unset variable named %s', (key, { expect }) => {
        const env = process.env;
        try {
            process.env = {};
            expect(() => getRequiredEnv(key)).toThrow(new EnvironmentNotFoundError(key));
        } finally {
            process.env = env;
        }
    });
});
