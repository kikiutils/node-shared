import { antfu } from '@antfu/eslint-config';
import { createBaseConfigs } from '@kikiutils/eslint-config/base';

export default antfu(
    {
        type: 'lib',
        typescript: true,
    },
    createBaseConfigs(),
    {
        rules: {
            // This package implements `EnhancedDate`, and its other modules must not depend on the optional date-fns peer.
            'kikiutils/prefer-enhanced-date': 'off',
            'node/no-unpublished-import': 'error',
            'ts/explicit-function-return-type': 'off',
        },
    },
);
