import {
    describe,
    it,
} from 'vitest';

import { joinCjkText } from '../src/string';

describe('joinCjkText', () => {
    it.for([
        {
            expected: '',
            name: 'no parts',
            parts: [],
        },
        {
            expected: '新增 IP 存取規則',
            name: 'a Han character followed by a Latin letter',
            parts: [
                '新增',
                'IP 存取規則',
            ],
        },
        {
            expected: 'IP 存取',
            name: 'a Latin letter followed by a Han character',
            parts: [
                'IP',
                '存取',
            ],
        },
        {
            expected: '共 3 筆',
            name: 'digits between Han characters',
            parts: [
                '共',
                '3',
                '筆',
            ],
        },
        {
            expected: 'ログイン ID',
            name: 'Katakana followed by a Latin letter',
            parts: [
                'ログイン',
                'ID',
            ],
        },
        {
            expected: 'ひらがな A',
            name: 'Hiragana followed by a Latin letter',
            parts: [
                'ひらがな',
                'A',
            ],
        },
        {
            expected: 'ㄅㄆ A',
            name: 'Bopomofo followed by a Latin letter',
            parts: [
                'ㄅㄆ',
                'A',
            ],
        },
        {
            expected: '𠀋 A',
            name: 'a supplementary-plane Han character followed by a Latin letter',
            parts: [
                '𠀋',
                'A',
            ],
        },
        {
            expected: 'A 𠀋',
            name: 'a Latin letter followed by a supplementary-plane Han character',
            parts: [
                'A',
                '𠀋',
            ],
        },
        {
            expected: '𠀋 A',
            name: 'a supplementary-plane character split across parts',
            parts: [
                '\uD840',
                '',
                '\uDC0B',
                'A',
            ],
        },
        {
            expected: 'A 𠀋 1',
            name: 'a split supplementary-plane Han character between ASCII fragments',
            parts: [
                'A',
                '\uD840',
                '',
                '\uDC0B',
                '1',
            ],
        },
        {
            expected: 'A 𠀋B',
            name: 'a split Han character with a letter after the low surrogate in the same part',
            parts: [
                'A',
                '\uD840',
                '\uDC0BB',
            ],
        },
        {
            expected: 'A𠀋 1',
            name: 'a split Han character with a letter before the high surrogate in the same part',
            parts: [
                'A\uD840',
                '\uDC0B',
                '1',
            ],
        },
        {
            expected: 'A😀1',
            name: 'a split emoji between ASCII fragments',
            parts: [
                'A',
                '\uD83D',
                '\uDE00',
                '1',
            ],
        },
        {
            expected: 'A\uD840',
            name: 'an unmatched high surrogate before empty trailing fragments',
            parts: [
                'A',
                '\uD840',
                '',
            ],
        },
        {
            expected: '한국어A',
            name: 'Hangul followed by a Latin letter',
            parts: [
                '한국어',
                'A',
            ],
        },
        {
            expected: '刪除帳號',
            name: 'two Han characters',
            parts: [
                '刪除',
                '帳號',
            ],
        },
        {
            expected: '新增 IP',
            name: 'empty parts between joints',
            parts: [
                '',
                '新增',
                '',
                'IP',
                '',
            ],
        },
        {
            expected: '新增：IP',
            name: 'punctuation at the joint',
            parts: [
                '新增：',
                'IP',
            ],
        },
        {
            expected: '新增 IP',
            name: 'a space already at the joint',
            parts: [
                '新增 ',
                'IP',
            ],
        },
        {
            expected: '新增\u200BIP',
            name: 'a zero-width space at the joint',
            parts: [
                '新增',
                '\u200BIP',
            ],
        },
    ])('should handle $name', (
        {
            expected,
            parts,
        },
        { expect },
    ) => {
        expect(joinCjkText(...parts)).toBe(expected);
    });
});
