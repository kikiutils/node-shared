import { inspect } from 'node:util';

import { Decimal } from 'decimal.js';
import {
    describe,
    it,
} from 'vitest';

import { PrecisionNumber } from '../../src/classes/precision-number';

describe('class PrecisionNumber', () => {
    describe('construction and configuration', () => {
        it('should default to two decimal places and round toward zero', ({ expect }) => {
            const value = new PrecisionNumber();

            expect(value.value).toBe('0.00');
            expect(value.decimalPlaces).toBe(2);
            expect(value.rounding).toBe(Decimal.ROUND_DOWN);
        });

        it.for([
            {
                expected: '123.45',
                input: ' 123.456 ',
                name: 'a padded string',
            },
            {
                expected: '123.45',
                input: 123.456,
                name: 'a number',
            },
            {
                expected: '-123.45',
                input: '-123.456',
                name: 'a negative value',
            },
            {
                expected: '0.50',
                input: '+.5',
                name: 'a signed value without an integer part',
            },
            {
                expected: '1.23',
                input: new Decimal('1.239'),
                name: 'a Decimal instance',
            },
            {
                expected: '123456789012345678901234567890.00',
                input: 123456789012345678901234567890n,
                name: 'a bigint beyond safe native precision',
            },
            {
                expected: '9007199254740993.00',
                input: '9007199254740993',
                name: 'a value beyond safe native precision',
            },
        ])(
            'should normalize $name',
            ({ expected, input }, { expect }) => {
                expect(new PrecisionNumber(input).value).toBe(expected);
            },
        );

        it('should apply custom precision and rounding', ({ expect }) => {
            const value = new PrecisionNumber('123.456', 3, Decimal.ROUND_UP);

            expect(value.value).toBe('123.456');
            expect(value.decimalPlaces).toBe(3);
            expect(value.rounding).toBe(Decimal.ROUND_UP);
            expect(new PrecisionNumber('123.456', 2, Decimal.ROUND_UP).value).toBe('123.46');
            expect(new PrecisionNumber('123.456', 0).value).toBe('123');
            // Numbers use their shortest round-trip string, unlike the native `toFixed`.
            expect(new PrecisionNumber(1.005, 2, Decimal.ROUND_HALF_UP).value).toBe('1.01');
        });

        it.for([
            'not-a-number',
            '',
            '1.',
            '1.23e2',
            '0x10',
            // Full-width digits typed through CJK input methods are not plain decimal notation.
            '１２３',
            'NaN',
            'Infinity',
            Number.NaN,
            Number.POSITIVE_INFINITY,
            new Decimal('Infinity'),
        ])(
            'should reject %s as a value or operand',
            (input, { expect }) => {
                expect(() => new PrecisionNumber(input)).toThrow(TypeError);
                expect(() => new PrecisionNumber('1').plus(input)).toThrow(TypeError);
            },
        );

        it('should create instances from valid input and return undefined otherwise', ({ expect }) => {
            const value = PrecisionNumber.tryFrom(' 1.239 ', 3, Decimal.ROUND_UP);

            expect(value).toBeInstanceOf(PrecisionNumber);
            expect(value?.value).toBe('1.239');
            expect(value?.decimalPlaces).toBe(3);
            expect(value?.rounding).toBe(Decimal.ROUND_UP);
            expect(PrecisionNumber.tryFrom(12.345)?.value).toBe('12.34');
            expect(PrecisionNumber.tryFrom(-5n)?.value).toBe('-5.00');

            for (const input of [
                'Infinity',
                Number.NaN,
                null,
                {},
                { toStringTag: '[object Decimal]' },
            ]) {
                expect(PrecisionNumber.tryFrom(input)).toBeUndefined();
            }
        });

        it.for([
            {
                decimalPlaces: -1,
                rounding: Decimal.ROUND_DOWN,
            },
            {
                decimalPlaces: 1.5,
                rounding: Decimal.ROUND_DOWN,
            },
            {
                decimalPlaces: Number.NaN,
                rounding: Decimal.ROUND_DOWN,
            },
            {
                decimalPlaces: 51,
                rounding: Decimal.ROUND_DOWN,
            },
            {
                decimalPlaces: 2,
                rounding: 9 as Decimal.Rounding,
            },
            {
                decimalPlaces: 2,
                rounding: 1.5 as Decimal.Rounding,
            },
        ])(
            'should reject decimalPlaces $decimalPlaces with rounding $rounding as a format',
            (
                {
                    decimalPlaces,
                    rounding,
                },
                { expect },
            ) => {
                expect(() => new PrecisionNumber('1', decimalPlaces, rounding)).toThrow(RangeError);
                expect(() => new PrecisionNumber('1').toFixed(decimalPlaces, rounding)).toThrow(RangeError);
                expect(() => PrecisionNumber.tryFrom('1', decimalPlaces, rounding)).toThrow(RangeError);
                expect(() => PrecisionNumber.tryFrom('invalid', decimalPlaces, rounding)).toThrow(RangeError);
            },
        );

        it('should reject non-number format arguments as a TypeError', ({ expect }) => {
            // @ts-expect-error Untyped callers can pass configuration strings.
            expect(() => new PrecisionNumber('1', '2')).toThrow(TypeError);
            // @ts-expect-error Untyped callers can pass configuration strings.
            expect(() => new PrecisionNumber('1').toFixed(2, '1')).toThrow(TypeError);
        });

        it('should accept the maximum of 50 decimal places', ({ expect }) => {
            const expected = `1.${'0'.repeat(50)}`;

            expect(new PrecisionNumber('1', 50).value).toBe(expected);
            expect(new PrecisionNumber('1').toFixed(50)).toBe(expected);
        });
    });

    describe('arithmetic and identity', () => {
        it.for([
            {
                expected: '150.750',
                input: '100.500',
                method: 'plus',
                operand: '50.25',
            },
            {
                expected: '50.250',
                input: '100.500',
                method: 'minus',
                operand: '50.25',
            },
            {
                expected: '1.500',
                input: '10.000',
                method: 'times',
                operand: '0.15',
            },
            {
                expected: '3.334',
                input: '10.000',
                method: 'div',
                operand: '3',
            },
            {
                expected: '2.500',
                input: '10.500',
                method: 'mod',
                operand: '4',
            },
            {
                expected: '8.000',
                input: '2.000',
                method: 'pow',
                operand: '3',
            },
            {
                expected: '2.000',
                input: '10.500',
                method: 'divToInt',
                operand: '4',
            },
            {
                expected: '1.250',
                input: '1.230',
                method: 'toNearest',
                operand: '0.05',
            },
        ] as const)(
            'should return a new instance with the same configuration from $method($operand) on $input',
            (
                {
                    expected,
                    input,
                    method,
                    operand,
                },
                { expect },
            ) => {
                const original = new PrecisionNumber(input, 3, Decimal.ROUND_UP);
                const result = original[method](operand);

                expect(result).toBeInstanceOf(PrecisionNumber);
                expect(result).not.toBe(original);
                expect(result.value).toBe(expected);
                expect(result.decimalPlaces).toBe(3);
                expect(result.rounding).toBe(Decimal.ROUND_UP);
                expect(original.value).toBe(input);
            },
        );

        it.for([
            {
                expected: '123.45',
                input: '-123.45',
                method: 'abs',
            },
            {
                expected: '-123.45',
                input: '123.45',
                method: 'neg',
            },
            {
                expected: '2.00',
                input: '1.01',
                method: 'ceil',
            },
            {
                expected: '1.00',
                input: '1.99',
                method: 'floor',
            },
        ] as const)(
            'should return a new instance with the same configuration from $method on $input',
            (
                {
                    expected,
                    input,
                    method,
                },
                { expect },
            ) => {
                const original = new PrecisionNumber(input, 2, Decimal.ROUND_HALF_UP);
                const result = original[method]();

                expect(result).not.toBe(original);
                expect(result.value).toBe(expected);
                expect(result.decimalPlaces).toBe(2);
                expect(result.rounding).toBe(Decimal.ROUND_HALF_UP);
                expect(original.value).toBe(input);
            },
        );

        it('should truncate integer division toward zero', ({ expect }) => {
            expect(new PrecisionNumber('-7').divToInt('2').value).toBe('-3.00');
            expect(new PrecisionNumber('7.99').divToInt('0.5').value).toBe('15.00');
        });

        it('should round to the nearest step with the instance or an explicit rounding mode', ({ expect }) => {
            const value = new PrecisionNumber('1.23');

            expect(value.toNearest('0.05').value).toBe('1.20');
            expect(value.toNearest('0.05', Decimal.ROUND_HALF_UP).value).toBe('1.25');
            expect(value.toNearest('-0.05', Decimal.ROUND_UP).value).toBe('1.25');
            // The step result is rounded again to the instance's decimal places.
            expect(new PrecisionNumber('1').toNearest('0.003').value).toBe('0.99');
            expect(() => value.toNearest('0.05', 9 as Decimal.Rounding)).toThrow(RangeError);
            // @ts-expect-error Untyped callers can pass configuration strings.
            expect(() => value.toNearest('0.05', '1')).toThrow(TypeError);
            expect(() => value.toNearest('abc')).toThrow(TypeError);
            expect(() => value.toNearest('0')).toThrow(RangeError);
        });

        it('should sum mixed values exactly and round once', ({ expect }) => {
            function* values() {
                yield '0.005';
                yield 0.005;
                yield new PrecisionNumber('1.5');
                yield 2n;
            }

            const total = PrecisionNumber.sum(values(), 3, Decimal.ROUND_UP);

            expect(total).toBeInstanceOf(PrecisionNumber);
            expect(total.value).toBe('3.510');
            expect(total.decimalPlaces).toBe(3);
            expect(total.rounding).toBe(Decimal.ROUND_UP);
            expect(PrecisionNumber.sum([
                '0.005',
                '0.005',
            ]).value).toBe('0.01');

            expect(new PrecisionNumber('0.005').plus('0.005').value).toBe('0.00');
            expect(PrecisionNumber.sum([]).value).toBe('0.00');
            expect(() => PrecisionNumber.sum([
                '1',
                'abc',
            ])).toThrow(TypeError);
        });

        it('should keep arithmetic exact beyond the default decimal.js precision', ({ expect }) => {
            expect(new PrecisionNumber('1000000000000000000000', 0).plus('1').value).toBe('1000000000000000000001');
            expect(new PrecisionNumber('123456789012345678901.23').times('10').value).toBe('1234567890123456789012.30');
        });

        it('should round only once when operands exceed 100 significant digits', ({ expect }) => {
            const operand = `0.004${'9'.repeat(100)}`;

            expect(new PrecisionNumber('1', 2, Decimal.ROUND_HALF_UP).plus(operand).value).toBe('1.00');
            expect(new PrecisionNumber('9'.repeat(60), 0).times('9'.repeat(60)).value).toHaveLength(120);
        });

        it('should keep 100 significant digits for division and non-integer powers', ({ expect }) => {
            expect(new PrecisionNumber('1', 50).div('3').value).toBe(`0.${'3'.repeat(50)}`);
            expect(new PrecisionNumber('2', 50).pow('0.5').value).toBe('1.41421356237309504880168872420969807856967187537694');
            expect(new PrecisionNumber('4', 2).pow('-0.5').value).toBe('0.50');
            expect(new PrecisionNumber(`1${'0'.repeat(49)}`, 50).div('3').value).toBe(`${'3'.repeat(49)}.${'3'.repeat(50)}`);
        });

        it('should ignore the global Decimal configuration', ({ expect }) => {
            const {
                modulo,
                precision,
            } = Decimal;

            Decimal.set({
                modulo: Decimal.EUCLID,
                precision: 5,
            });

            try {
                expect(new PrecisionNumber('123.456', 3).times('1000').value).toBe('123456.000');
                expect(new PrecisionNumber('-5').mod('3').value).toBe('-2.00');
            } finally {
                Decimal.set({
                    modulo,
                    precision,
                });
            }
        });

        it('should store negative zero as zero', ({ expect }) => {
            for (const value of [
                new PrecisionNumber('-0.001'),
                new PrecisionNumber(-0),
                new PrecisionNumber('1').minus('1.001'),
                new PrecisionNumber('-0.001').clone(),
            ]) {
                expect(value.isZero()).toBe(true);
                expect(value.isNegative()).toBe(false);
                expect(Object.is(value.toNumber(), 0)).toBe(true);
            }
        });

        it('should reject non-finite results as a RangeError', ({ expect }) => {
            const value = new PrecisionNumber('10');

            expect(() => value.div('0')).toThrow(RangeError);
            expect(() => new PrecisionNumber('0').div('0')).toThrow(RangeError);
            expect(() => value.mod('0')).toThrow(RangeError);
            expect(() => value.divToInt('0')).toThrow(RangeError);
            expect(() => new PrecisionNumber('-8').pow('0.5')).toThrow(RangeError);
        });

        it('should reject results beyond 1000 integer digits as a RangeError', ({ expect }) => {
            const value = new PrecisionNumber('10');

            expect(() => value.pow('100000000')).toThrow(RangeError);
            expect(() => value.pow('1000000000000000')).toThrow(RangeError);
            expect(() => value.pow('1000')).toThrow(RangeError);
            expect(() => new PrecisionNumber(`1${'0'.repeat(999)}`).times('10')).toThrow(RangeError);
        });

        it('should accept exactly 1000 integer digits and reject longer values as a RangeError', ({ expect }) => {
            const digits = `1${'0'.repeat(999)}`;
            const tooLong = '9'.repeat(1001);
            const huge = new Decimal('1e1000');

            expect(new PrecisionNumber(digits, 0).value).toBe(digits);
            expect(new PrecisionNumber('10').pow('999').value).toBe(`${digits}.00`);
            expect(() => new PrecisionNumber(tooLong)).toThrow(RangeError);
            expect(() => new PrecisionNumber(huge)).toThrow(RangeError);
            expect(() => new PrecisionNumber('1').plus(huge)).toThrow(RangeError);
            expect(PrecisionNumber.tryFrom(tooLong)).toBeUndefined();
            expect(PrecisionNumber.tryFrom(10n ** 1000n)).toBeUndefined();
            expect(PrecisionNumber.tryFrom(huge)).toBeUndefined();
            expect(PrecisionNumber.tryFrom(`${'9'.repeat(1000)}.999`, 2, Decimal.ROUND_UP)).toBeUndefined();
            expect(PrecisionNumber.tryFrom(new Decimal('1e999'))?.value).toBe(`${digits}.00`);
        });

        it.for([
            {
                expected: '2.00',
                input: '1.00',
            },
            {
                expected: '2.00',
                input: '2.00',
            },
            {
                expected: '4.00',
                input: '4.00',
            },
            {
                expected: '4.00',
                input: '5.00',
            },
        ])(
            'should clamp $input inclusively without mutating the original',
            ({ expected, input }, { expect }) => {
                const original = new PrecisionNumber(input);
                const result = original.clamp('2', '4');

                expect(result).not.toBe(original);
                expect(result.value).toBe(expected);
                expect(original.value).toBe(input);
            },
        );

        it('should reject inverted clamp bounds', ({ expect }) => {
            const value = new PrecisionNumber('3');

            expect(() => value.clamp('4', '2')).toThrow(RangeError);
            expect(() => value.clamp('4', '2')).toThrow('Invalid clamp range');
        });
    });

    describe('comparison and predicates', () => {
        it('should compare as a sort comparator', ({ expect }) => {
            const values = [
                '10',
                '-1.5',
                '2',
                '2.00',
            ].map((value) => new PrecisionNumber(value));

            expect(new PrecisionNumber('1').cmp('2')).toBe(-1);
            expect(new PrecisionNumber('2').cmp(2n)).toBe(0);
            expect(new PrecisionNumber('3').cmp(new PrecisionNumber('2'))).toBe(1);
            expect(values.sort((a, b) => a.cmp(b)).map(String)).toEqual([
                '-1.50',
                '2.00',
                '2.00',
                '10.00',
            ]);

            expect(() => new PrecisionNumber('1').cmp('abc')).toThrow(TypeError);
        });

        it('should parse operands and distinguish strict from inclusive comparisons', ({ expect }) => {
            const methods = [
                'eq',
                'gt',
                'gte',
                'lt',
                'lte',
            ] as const;

            const results = (input: string) => {
                const value = new PrecisionNumber(input);
                return methods.map((method) => value[method]('50'));
            };

            // Order: eq, gt, gte, lt, lte.
            expect(results('49')).toEqual([
                false,
                false,
                false,
                true,
                true,
            ]);

            expect(results('50')).toEqual([
                true,
                false,
                true,
                false,
                true,
            ]);

            expect(results('51')).toEqual([
                false,
                true,
                true,
                false,
                false,
            ]);

            const value = new PrecisionNumber('50');

            for (const operand of [
                ' 50 ',
                50n,
                '50.000',
                new PrecisionNumber('50'),
            ]) {
                expect(value.eq(operand)).toBe(true);
                expect(value.gt(operand)).toBe(false);
            }

            for (const method of methods) expect(() => value[method]('abc')).toThrow(TypeError);
        });

        it.for([
            {
                input: '1.25',
                integer: false,
                negative: false,
                positive: true,
                zero: false,
            },
            {
                input: '-1',
                integer: true,
                negative: true,
                positive: false,
                zero: false,
            },
            {
                input: '0',
                integer: true,
                negative: false,
                positive: false,
                zero: true,
            },
        ])(
            'should expose numeric state predicates for $input',
            (
                {
                    input,
                    integer,
                    negative,
                    positive,
                    zero,
                },
                { expect },
            ) => {
                const value = new PrecisionNumber(input);

                expect(value.isInteger()).toBe(integer);
                expect(value.isNegative()).toBe(negative);
                expect(value.isPositive()).toBe(positive);
                expect(value.isZero()).toBe(zero);
            },
        );
    });

    describe('conversion and formatting', () => {
        it('should copy values and configuration into independent instances', ({ expect }) => {
            const original = new PrecisionNumber('1.234', 3, Decimal.ROUND_UP);

            // The constructor copies only the value, so the copy uses the default configuration.
            expect(new PrecisionNumber(original).value).toBe('1.23');

            for (const copy of [
                new PrecisionNumber(original, 3, Decimal.ROUND_UP),
                original.clone(),
            ]) {
                expect(copy).not.toBe(original);
                expect(copy.value).toBe('1.234');
                expect(copy.decimalPlaces).toBe(3);
                expect(copy.rounding).toBe(Decimal.ROUND_UP);
            }
        });

        it('should expose fixed text for serialization and numeric values for numeric coercion', ({ expect }) => {
            const value = new PrecisionNumber('123.45');

            expect(value.toNumber()).toBe(123.45);
            expect(+value).toBe(123.45);
            expect(value.toString()).toBe('123.45');
            expect(String(value)).toBe('123.45');
            expect(inspect(value)).toBe('123.45');
            expect(value.toJSON()).toBe('123.45');
            expect(JSON.stringify({ value })).toBe('{"value":"123.45"}');
        });

        it('should format with per-call precision and rounding without changing stored configuration', ({ expect }) => {
            const value = new PrecisionNumber('123.456', 3);

            expect(value.toFixed()).toBe('123.456');
            expect(value.toFixed(2)).toBe('123.45');
            expect(value.toFixed(2, Decimal.ROUND_UP)).toBe('123.46');
            expect(new PrecisionNumber('-0.40').toFixed(0)).toBe('0');
            expect(value.value).toBe('123.456');
            expect(value.decimalPlaces).toBe(3);
            expect(value.rounding).toBe(Decimal.ROUND_DOWN);
            expect(PrecisionNumber.toFixed('123.456')).toBe('123.45');
            expect(PrecisionNumber.toFixed('123.456', 2, Decimal.ROUND_UP)).toBe('123.46');
        });
    });
});
