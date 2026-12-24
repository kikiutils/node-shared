import { antfu } from '@antfu/eslint-config';
import { createBaseConfigs } from '@kikiutils/eslint-config/base';

export default antfu(
    {
        type: 'lib',
        typescript: true,
    },
    createBaseConfigs(),
    {
        files: ['src/logger/_internals/logger.ts'],
        rules: {
            // Importing the ts-extras barrel for these built-ins also loads its unrelated modules in Node.
            'typefest/prefer-ts-extras-object-has-own': 'off',
            'typefest/prefer-ts-extras-object-keys': 'off',
        },
    },
    {
        rules: {
            // This package implements `EnhancedDate`, and using it in the logger would load date-fns just to get a timestamp.
            'kikiutils/prefer-enhanced-date': 'off',
            'node/no-unpublished-import': 'error',
            'ts/explicit-function-return-type': 'off',
        },
    },
);
