import type { Decimal } from 'decimal.js';

import {
    BoundedDecimal,
    formatRoundedDecimal,
} from './_internals/decimal';
import type { PrecisionNumber } from './classes/precision-number';

type CalculableValue = bigint | Decimal.Value | PrecisionNumber;

export interface ToPercentageStringOptions {
    decimalPlaces?: number;
    withSymbol?: boolean;
}

const maxPercentageDecimalPlaces = 20;
const TruncatingDecimal = BoundedDecimal.clone({ rounding: BoundedDecimal.ROUND_DOWN });

function toDecimalInput(value: CalculableValue) {
    return typeof value === 'object' ? value.toString() : value;
}

export function toPercentageString(
    numerator: CalculableValue,
    denominator: CalculableValue,
    options?: ToPercentageStringOptions,
) {
    const decimalPlaces = options?.decimalPlaces ?? 2;
    if (typeof decimalPlaces !== 'number') throw new TypeError(`decimalPlaces must be a number, got ${typeof decimalPlaces}.`);
    if (!Number.isInteger(decimalPlaces) || decimalPlaces < 0 || decimalPlaces > maxPercentageDecimalPlaces) {
        throw new RangeError(`decimalPlaces must be an integer from 0 to ${maxPercentageDecimalPlaces}, got ${decimalPlaces}.`);
    }

    let dividend: Decimal;
    let divisor: Decimal.Value;
    let percentage: Decimal;
    try {
        dividend = new TruncatingDecimal(toDecimalInput(numerator));
        divisor = toDecimalInput(denominator);
        percentage = dividend.div(divisor).times(100);
    } catch (error) {
        throw new TypeError('Invalid decimal value', { cause: error });
    }

    if (percentage.isFinite()) {
        // Half-up needs only the first discarded digit. Truncation keeps that digit even just below a tie.
        const requiredPrecision = percentage.e + 1 + decimalPlaces + 1;
        if (requiredPrecision > TruncatingDecimal.precision) {
            const WideDecimal = TruncatingDecimal.clone({ precision: requiredPrecision });
            percentage = new WideDecimal(dividend).div(divisor).times(100);
        }

        percentage = percentage.toDecimalPlaces(decimalPlaces, BoundedDecimal.ROUND_HALF_UP);
    } else {
        percentage = new BoundedDecimal(0);
    }

    const result = formatRoundedDecimal(percentage, decimalPlaces);
    return options?.withSymbol ?? true ? `${result}%` : result;
}
