import type { FormItemRule } from 'element-plus';

export function createElFormItemRuleWithDefaults(
    message: FormItemRule['message'],
    options: FormItemRule = {},
): FormItemRule {
    const rule: FormItemRule = {
        ...options,
        required: options.required ?? true,
        trigger: options.trigger ?? 'blur',
        type: options.type ?? 'string',
    };

    if (message === undefined) delete rule.message;
    else rule.message = message;

    return rule;
}
