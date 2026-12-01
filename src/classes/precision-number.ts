import { Decimal } from 'decimal.js';

import {
    BoundedDecimal,
    formatRoundedDecimal,
} from '../_internals/decimal';

// Use decimal.js's maximum precision for exact arithmetic. Division and powers round at 100 significant digits.
const ExactDecimal = Decimal.clone({
    defaults: true,
    precision: 1e9,
});

const zero = new ExactDecimal(0);

// Exponents on powers and Decimal inputs can otherwise produce arbitrarily long fixed-notation output.
const maxIntegerDigits = 1000;

const maxDecimalPlaces = 50;

// decimal.js also parses non-decimal bases, exponents, and non-finite values.
const decimalStringPattern = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/;

export type PrecisionNumberValue = Decimal.Value | PrecisionNumber;

/** Arithmetic, rounding, and `clamp` return a new instance with the same format configuration. */
export class PrecisionNumber {
    readonly #decimalPlaces: number;
    readonly #rounding: Decimal.Rounding;
    #decimal: Decimal;

    constructor(
        value: PrecisionNumberValue = 0,
        decimalPlaces: number = 2,
        rounding: Decimal.Rounding = Decimal.ROUND_DOWN,
    ) {
        validateFormat(decimalPlaces, rounding);
        this.#decimalPlaces = decimalPlaces;
        this.#rounding = rounding;
        this.#decimal = value === 0 ? zero : this.#round(PrecisionNumber.#toDecimal(value));
    }

    static #parse(value: unknown): Decimal | undefined {
        if (typeof value === 'string') {
            const text = value.trim();
            return decimalStringPattern.test(text) ? new ExactDecimal(text) : undefined;
        }

        if (typeof value === 'bigint') return new ExactDecimal(value);
        if (typeof value === 'number') return Number.isFinite(value) ? new ExactDecimal(value) : undefined;
        try {
            if (value instanceof PrecisionNumber) return value.#decimal;
            if (!Decimal.isDecimal(value)) return;
            const decimal = new ExactDecimal(value);
            return decimal.isFinite() ? decimal : undefined;
        } catch {
            // Proxies and objects imitating either prototype can fail brand checks or conversion.
        }
    }

    static #toDecimal(value: PrecisionNumberValue) {
        const decimal = PrecisionNumber.#parse(value);
        if (!decimal) throw new TypeError('Invalid decimal value: expected a finite plain decimal');
        return decimal;
    }

    #round(decimal: Decimal) {
        const rounded = decimal.toDecimalPlaces(this.#decimalPlaces, this.#rounding);
        if (!rounded.isFinite()) throw new RangeError('Result is not finite');
        if (rounded.e >= maxIntegerDigits) throw new RangeError('Result exceeds the supported magnitude');
        if (rounded.isZero()) return zero;
        // decimal.js keeps the operand's constructor, so rewrap bounded results before further exact arithmetic.
        return rounded.constructor === ExactDecimal ? rounded : new ExactDecimal(rounded);
    }

    #derive(decimal?: Decimal) {
        const result = new PrecisionNumber(0, this.#decimalPlaces, this.#rounding);
        result.#decimal = decimal === undefined ? this.#decimal : this.#round(decimal);
        return result;
    }

    get decimalPlaces() {
        return this.#decimalPlaces;
    }

    get rounding() {
        return this.#rounding;
    }

    get value() {
        return formatRoundedDecimal(this.#decimal, this.#decimalPlaces);
    }

    static toFixed(
        value: PrecisionNumberValue,
        decimalPlaces: number = 2,
        rounding: Decimal.Rounding = Decimal.ROUND_DOWN,
    ) {
        return new PrecisionNumber(value, decimalPlaces, rounding).value;
    }

    /** Rounds once after summing every value. */
    static sum(
        values: Iterable<PrecisionNumberValue>,
        decimalPlaces: number = 2,
        rounding: Decimal.Rounding = Decimal.ROUND_DOWN,
    ) {
        let total = zero;
        for (const value of values) total = total.plus(PrecisionNumber.#toDecimal(value));
        return new PrecisionNumber(total, decimalPlaces, rounding);
    }

    /** Returns `undefined` for an invalid or out-of-range value. Format configuration errors propagate. */
    static tryFrom(
        value: unknown,
        decimalPlaces: number = 2,
        rounding: Decimal.Rounding = Decimal.ROUND_DOWN,
    ) {
        const instance = new PrecisionNumber(0, decimalPlaces, rounding);
        const decimal = PrecisionNumber.#parse(value);
        if (!decimal) return;
        try {
            instance.#decimal = instance.#round(decimal);
        } catch {
            return;
        }

        return instance;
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

    /** Applying this instance's precision after clamping can round the result outside the bounds. */
    clamp(min: PrecisionNumberValue, max: PrecisionNumberValue) {
        const minDecimal = PrecisionNumber.#toDecimal(min);
        const maxDecimal = PrecisionNumber.#toDecimal(max);
        if (minDecimal.gt(maxDecimal)) throw new RangeError('Invalid clamp range: min cannot be greater than max');
        return this.#derive(ExactDecimal.min(ExactDecimal.max(this.#decimal, minDecimal), maxDecimal));
    }

    cmp(value: PrecisionNumberValue) {
        return this.#decimal.comparedTo(PrecisionNumber.#toDecimal(value)) as -1 | 0 | 1;
    }

    clone() {
        return this.#derive();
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
        return this.#decimal.isNegative();
    }

    isPositive() {
        return !this.#decimal.isZero() && this.#decimal.isPositive();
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
        const rounded = decimalPlaces >= this.#decimalPlaces ? this.#decimal : this.#decimal.toDecimalPlaces(decimalPlaces, rounding);
        return formatRoundedDecimal(rounded, decimalPlaces);
    }

    toJSON() {
        return this.value;
    }

    /** A step with more decimal places than this instance is rounded again, so the result can leave the step grid. */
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
