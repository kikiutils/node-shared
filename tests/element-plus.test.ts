import type { FormItemRule } from 'element-plus';
import {
    describe,
    it,
} from 'vitest';

import { createElFormItemRuleWithDefaults } from '../src/element-plus';

describe('createElFormItemRuleWithDefaults', () => {
    it('should create a required string rule validated on blur by default', ({ expect }) => {
        expect(createElFormItemRuleWithDefaults('Required')).toEqual<FormItemRule>({
            message: 'Required',
            required: true,
            trigger: 'blur',
            type: 'string',
        });
    });

    it('should clear a supplied message and default undefined options from untyped callers', ({ expect }) => {
        const options = {
            message: 'Ignored',
            required: undefined,
            trigger: undefined,
            type: undefined,
        };

        // @ts-expect-error JavaScript callers can pass explicit undefined for optional fields.
        expect(createElFormItemRuleWithDefaults(undefined, options)).toStrictEqual<FormItemRule>({
            required: true,
            trigger: 'blur',
            type: 'string',
        });
    });

    it('should override defaults while preserving extra fields and the original options', ({ expect }) => {
        const validator = () => true;
        const options = Object.freeze({
            message: 'Ignored',
            required: false,
            trigger: [
                'change',
                'blur',
            ],
            type: 'number' as const,
            validator,
        });

        expect(createElFormItemRuleWithDefaults('Explicit', options)).toEqual({
            ...options,
            message: 'Explicit',
        });
    });
});
