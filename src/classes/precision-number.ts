import { Decimal } from 'decimal.js';

// Private constructors isolate arithmetic from `Decimal.set` calls elsewhere. Sums, differences, products, and
// remainders have bounded digits, so they run at the maximum precision and stay exact; only division and powers,
// whose exact results can be unbounded, round at 100 significant digits before the final `decimalPlaces` rounding.
const ExactDecimal = Decimal.clone({
    defaults: true,
    precision: 1e9,
});

const BoundedDecimal = Decimal.clone({
    defaults: true,
    precision: 100,
});

// Bounds the length of the fixed-notation output, which `pow` and `Decimal` inputs could otherwise make unbounded.
const maxIntegerDigits = 1000;

// Bounds the fractional output, which decimal.js would allow up to 1e9 places. Division and powers keep 100
// significant digits, so they stay exact to 50 places for results below 10^50.
const maxDecimalPlaces = 50;

// Plain decimal notation only: decimal.js would also accept hex, binary, octal, exponent notation, `NaN`, and
// `Infinity`.
const decimalStringPattern = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/;

export type PrecisionNumberValue = Decimal.Value | PrecisionNumber;

/**
 * Arithmetic, rounding, and `clamp` return a new `PrecisionNumber` with this instance's `decimalPlaces` and `rounding`
 * and leave this instance unchanged. A result that is not finite or exceeds the magnitude limit throws `RangeError`.
 */
export class PrecisionNumber {
    readonly #decimalPlaces: number;
    readonly #rounding: Decimal.Rounding;
    #decimal: Decimal;

    constructor(
        value: PrecisionNumberValue = '0',
        decimalPlaces: number = 2,
        rounding: Decimal.Rounding = Decimal.ROUND_DOWN,
    ) {
        validateFormat(decimalPlaces, rounding);
        this.#decimalPlaces = decimalPlaces;
        this.#rounding = rounding;
        this.#decimal = this.#round(PrecisionNumber.#toDecimal(value));
    }

    static #parse(value: unknown): Decimal | undefined {
        if (value instanceof PrecisionNumber) return value.#decimal;
        if (typeof value === 'string') {
            const text = value.trim();
            return decimalStringPattern.test(text) ? new ExactDecimal(text) : undefined;
        }

        if (typeof value === 'bigint') return new ExactDecimal(value);
        if (typeof value === 'number') return Number.isFinite(value) ? new ExactDecimal(value) : undefined;
        if (!Decimal.isDecimal(value)) return;
        try {
            const decimal = new ExactDecimal(value);
            // The magnitude limit is enforced when rounding, the same way as for the other value types.
            return decimal.isFinite() ? decimal : undefined;
        } catch {
            // Objects that only imitate the Decimal brand cannot be converted.
        }
    }

    static #toDecimal(value: PrecisionNumberValue) {
        const decimal = PrecisionNumber.#parse(value);
        if (!decimal) throw new TypeError('Invalid decimal value: expected a finite plain decimal');
        return decimal;
    }

    #round(decimal: Decimal) {
        // decimal.js keeps the operand's constructor, so rewrapping stops `BoundedDecimal` results from rounding later
        // arithmetic at 100 digits.
        let rounded = decimal.toDecimalPlaces(this.#decimalPlaces, this.#rounding);
        if (rounded.constructor !== ExactDecimal) rounded = new ExactDecimal(rounded);
        if (!rounded.isFinite()) throw new RangeError('Result is not finite');
        if (rounded.e >= maxIntegerDigits) throw new RangeError('Result exceeds the supported magnitude');
        return rounded.isZero() ? new ExactDecimal(0) : rounded;
    }

    #derive(decimal: Decimal) {
        const result = new PrecisionNumber('0', this.#decimalPlaces, this.#rounding);
        result.#decimal = this.#round(decimal);
        return result;
    }

    get decimalPlaces() {
        return this.#decimalPlaces;
    }

    get rounding() {
        return this.#rounding;
    }

    get value() {
        return this.#decimal.toFixed(this.#decimalPlaces, this.#rounding);
    }

    static toFixed(
        value: PrecisionNumberValue,
        decimalPlaces: number = 2,
        rounding: Decimal.Rounding = Decimal.ROUND_DOWN,
    ) {
        return new PrecisionNumber(value, decimalPlaces, rounding).value;
    }

    /** Adds every value exactly and rounds once, unlike chained `plus` calls that round after each step. */
    static sum(
        values: Iterable<PrecisionNumberValue>,
        decimalPlaces: number = 2,
        rounding: Decimal.Rounding = Decimal.ROUND_DOWN,
    ) {
        let total = new ExactDecimal(0);
        for (const value of values) total = total.plus(PrecisionNumber.#toDecimal(value));
        return new PrecisionNumber(total, decimalPlaces, rounding);
    }

    /** Only an invalid value returns `undefined`; invalid `decimalPlaces` or `rounding` arguments throw. */
    static tryFrom(
        value: unknown,
        decimalPlaces: number = 2,
        rounding: Decimal.Rounding = Decimal.ROUND_DOWN,
    ) {
        const instance = new PrecisionNumber('0', decimalPlaces, rounding);
        const decimal = PrecisionNumber.#parse(value);
        if (!decimal) return;
        try {
            instance.#decimal = instance.#round(decimal);
            return instance;
        } catch {
            // Rounding only throws `RangeError` for values beyond the supported magnitude.
        }
    }

    [Symbol.for('nodejs.util.inspect.custom')]() {
        return this.value;
    }

    [Symbol.toPrimitive](hint: string) {
        if (hint === 'number') return this.#decimal.toNumber();
        return this.value;
    }

    abs() {
        return this.#derive(this.#decimal.absoluteValue());
    }

    ceil() {
        return this.#derive(this.#decimal.ceil());
    }

    /**
     * The bounds apply before rounding, so a bound with more decimal places than this instance can round outside the
     * range.
     */
    clamp(min: PrecisionNumberValue, max: PrecisionNumberValue) {
        const minDecimal = PrecisionNumber.#toDecimal(min);
        const maxDecimal = PrecisionNumber.#toDecimal(max);
        if (minDecimal.gt(maxDecimal)) throw new RangeError('Invalid clamp range: min cannot be greater than max');
        return this.#derive(ExactDecimal.min(ExactDecimal.max(this.#decimal, minDecimal), maxDecimal));
    }

    /** Returns `-1`, `0`, or `1`, so it can be passed to `Array.prototype.sort` as `(a, b) => a.cmp(b)`. */
    cmp(value: PrecisionNumberValue) {
        return this.#decimal.comparedTo(PrecisionNumber.#toDecimal(value));
    }

    clone() {
        return new PrecisionNumber(this.#decimal, this.#decimalPlaces, this.#rounding);
    }

    div(value: PrecisionNumberValue) {
        return this.#derive(new BoundedDecimal(this.#decimal).dividedBy(PrecisionNumber.#toDecimal(value)));
    }

    /** Divides and truncates the quotient toward zero. */
    divToInt(value: PrecisionNumberValue) {
        return this.#derive(this.#decimal.dividedToIntegerBy(PrecisionNumber.#toDecimal(value)));
    }

    eq(value: PrecisionNumberValue) {
        return this.#decimal.equals(PrecisionNumber.#toDecimal(value));
    }

    floor() {
        return this.#derive(this.#decimal.floor());
    }

    gt(value: PrecisionNumberValue) {
        return this.#decimal.gt(PrecisionNumber.#toDecimal(value));
    }

    gte(value: PrecisionNumberValue) {
        return this.#decimal.gte(PrecisionNumber.#toDecimal(value));
    }

    isInteger() {
        return this.#decimal.isInteger();
    }

    isNegative() {
        return this.#decimal.lt(0);
    }

    isPositive() {
        return this.#decimal.gt(0);
    }

    isZero() {
        return this.#decimal.isZero();
    }

    lt(value: PrecisionNumberValue) {
        return this.#decimal.lt(PrecisionNumber.#toDecimal(value));
    }

    lte(value: PrecisionNumberValue) {
        return this.#decimal.lte(PrecisionNumber.#toDecimal(value));
    }

    minus(value: PrecisionNumberValue) {
        return this.#derive(this.#decimal.minus(PrecisionNumber.#toDecimal(value)));
    }

    mod(value: PrecisionNumberValue) {
        return this.#derive(this.#decimal.modulo(PrecisionNumber.#toDecimal(value)));
    }

    neg() {
        return this.#derive(this.#decimal.negated());
    }

    plus(value: PrecisionNumberValue) {
        return this.#derive(this.#decimal.plus(PrecisionNumber.#toDecimal(value)));
    }

    pow(value: PrecisionNumberValue) {
        return this.#derive(new BoundedDecimal(this.#decimal).pow(PrecisionNumber.#toDecimal(value)));
    }

    times(value: PrecisionNumberValue) {
        return this.#derive(this.#decimal.times(PrecisionNumber.#toDecimal(value)));
    }

    toFixed(decimalPlaces: number = this.#decimalPlaces, rounding: Decimal.Rounding = this.#rounding) {
        validateFormat(decimalPlaces, rounding);
        const decimal = this.#decimal.toDecimalPlaces(decimalPlaces, rounding);
        return (decimal.isZero() ? decimal.absoluteValue() : decimal).toFixed(decimalPlaces);
    }

    toJSON() {
        return this.value;
    }

    /**
     * Rounds to the nearest multiple of `step`, defaulting to this instance's rounding mode. A step with more decimal
     * places than this instance is rounded again to `decimalPlaces`, so the result can leave the step grid.
     */
    toNearest(step: PrecisionNumberValue, rounding: Decimal.Rounding = this.#rounding) {
        validateRounding(rounding);
        const stepDecimal = PrecisionNumber.#toDecimal(step);
        // decimal.js returns zero for a zero step, which would silently erase an amount.
        if (stepDecimal.isZero()) throw new RangeError('Invalid step: step cannot be zero');
        return this.#derive(this.#decimal.toNearest(stepDecimal, rounding));
    }

    toNumber() {
        return this.#decimal.toNumber();
    }

    toString() {
        return this.value;
    }
}

function validateFormat(decimalPlaces: number, rounding: number) {
    if (typeof decimalPlaces !== 'number') throw new TypeError(`decimalPlaces must be a number, got ${typeof decimalPlaces}`);
    if (!Number.isInteger(decimalPlaces) || decimalPlaces < 0 || decimalPlaces > maxDecimalPlaces) {
        throw new RangeError(`decimalPlaces must be an integer from 0 to ${maxDecimalPlaces}, got ${decimalPlaces}`);
    }

    validateRounding(rounding);
}

function validateRounding(rounding: number) {
    if (typeof rounding !== 'number') throw new TypeError(`rounding must be a number, got ${typeof rounding}`);
    if (!Number.isInteger(rounding) || rounding < Decimal.ROUND_UP || rounding > Decimal.ROUND_HALF_FLOOR) {
        throw new RangeError(`rounding must be a decimal.js rounding mode from 0 to 8, got ${rounding}`);
    }
}
