import { Decimal } from 'decimal.js';
import {
    describe,
    it,
} from 'vitest';

import { PrecisionNumber } from '../src/classes/precision-number';
import { toPercentageString } from '../src/math';

const tenTo100 = 10n ** 100n;

describe('toPercentageString', () => {
    it.for([
        {
            denominator: 2,
            name: 'numbers',
            numerator: 0.5,
        },
        {
            denominator: 1.2,
            name: 'a floating-point sum',
            numerator: 0.1 + 0.2,
        },
        {
            denominator: '120',
            name: 'strings',
            numerator: '30',
        },
        {
            denominator: new Decimal(300),
            name: 'Decimal instances',
            numerator: new Decimal(75),
        },
        {
            denominator: new PrecisionNumber(160),
            name: 'PrecisionNumber instances',
            numerator: new PrecisionNumber(40),
        },
        {
            denominator: 8n,
            name: 'bigints',
            numerator: 2n,
        },
    ])('should format $name with the default precision and symbol', ({ denominator, numerator }, { expect }) => {
        expect(toPercentageString(numerator, denominator)).toBe('25.00%');
    });

    it.for([
        {
            expected: '33.3',
            options: {
                decimalPlaces: 1,
                withSymbol: false,
            },
        },
        {
            expected: '33%',
            options: { decimalPlaces: 0 },
        },
        {
            expected: `33.${'3'.repeat(20)}%`,
            options: { decimalPlaces: 20 },
        },
    ])('should format one-third as $expected for $options', ({ expected, options }, { expect }) => {
        expect(toPercentageString(1, 3, options)).toBe(expected);
    });

    it.for([
        {
            denominator: 0,
            name: 'NaN',
            numerator: 0,
        },
        {
            denominator: 0,
            name: 'infinity',
            numerator: 1,
        },
        {
            denominator: 1,
            name: 'NaN input',
            numerator: Number.NaN,
        },
        {
            denominator: 1,
            name: 'positive infinity input',
            numerator: Number.POSITIVE_INFINITY,
        },
        {
            denominator: 1,
            name: 'negative infinity input',
            numerator: Number.NEGATIVE_INFINITY,
        },
    ])('should format the $name fallback as zero with the configured precision', ({ denominator, numerator }, { expect }) => {
        expect(toPercentageString(numerator, denominator)).toBe('0.00%');
        expect(
            toPercentageString(
                numerator,
                denominator,
                {
                    decimalPlaces: 4,
                    withSymbol: false,
                },
            ),
        ).toBe('0.0000');
    });

    it('should round negative percentages and drop the sign when they round to zero', ({ expect }) => {
        expect(toPercentageString(-1, 3)).toBe('-33.33%');
        expect(toPercentageString('-0.00001', 1)).toBe('0.00%');
        expect(toPercentageString(-0, 1)).toBe('0.00%');
    });

    it('should keep precision beyond Number.MAX_SAFE_INTEGER', ({ expect }) => {
        expect(toPercentageString(9_007_199_254_740_993n, 9_007_199_254_740_992n, { decimalPlaces: 15 })).toBe('100.000000000000011%');
    });

    it.for([
        {
            decimalPlaces: 0,
            denominator: 1n,
            expected: `${(tenTo100 + 1n) * 100n}%`,
            name: 'all digits of a large integer',
            numerator: tenTo100 + 1n,
        },
        {
            decimalPlaces: 20,
            denominator: 3n,
            expected: `${'3'.repeat(102)}.${'3'.repeat(20)}%`,
            name: 'fractional digits after a long integer part',
            numerator: tenTo100,
        },
        {
            decimalPlaces: 0,
            denominator: 200n * tenTo100 + 1n,
            expected: '0%',
            name: 'a percentage just below 0.5',
            numerator: tenTo100,
        },
        {
            decimalPlaces: 0,
            denominator: -200n * tenTo100,
            expected: '-1%',
            name: 'a percentage of exactly -0.5',
            numerator: tenTo100,
        },
        {
            decimalPlaces: 0,
            denominator: 200n * tenTo100 - 1n,
            expected: '-1%',
            name: 'a percentage just below -0.5',
            numerator: -tenTo100,
        },
    ])('should preserve $name when rounding to $decimalPlaces places', (
        {
            decimalPlaces,
            denominator,
            expected,
            numerator,
        },
        { expect },
    ) => {
        expect(toPercentageString(numerator, denominator, { decimalPlaces })).toBe(expected);
    });

    it('should ignore the global Decimal rounding configuration', ({ expect }) => {
        const rounding = Decimal.rounding;
        Decimal.set({ rounding: Decimal.ROUND_DOWN });
        try {
            expect(toPercentageString(2, 3)).toBe('66.67%');
        } finally {
            Decimal.set({ rounding });
        }
    });

    it.for([
        -1,
        0.5,
        21,
        Number.NaN,
        Number.POSITIVE_INFINITY,
    ])('should reject decimalPlaces %s', (decimalPlaces, { expect }) => {
        expect(() => toPercentageString(1, 3, { decimalPlaces })).toThrow(RangeError);
    });

    it.for([
        {
            denominator: 1,
            numerator: 'not-a-number',
        },
        {
            denominator: 'not-a-number',
            numerator: 1,
        },
    ])('should reject invalid decimal input $numerator / $denominator as a TypeError', ({ denominator, numerator }, { expect }) => {
        expect(() => toPercentageString(numerator, denominator)).toThrow(TypeError);
    });

    it('should reject a non-number decimalPlaces setting as a TypeError', ({ expect }) => {
        // @ts-expect-error Untyped callers can pass configuration strings.
        expect(() => toPercentageString(1, 3, { decimalPlaces: '2' })).toThrow(TypeError);
    });
});
