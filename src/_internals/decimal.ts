import { Decimal } from 'decimal.js';

export const BoundedDecimal = Decimal.clone({
    defaults: true,
    precision: 100,
    rounding: Decimal.ROUND_HALF_UP,
});

export function formatRoundedDecimal(value: Decimal, decimalPlaces: number) {
    // Passing a scale to toFixed would copy and round the Decimal again.
    const text = value.toFixed();
    if (decimalPlaces === 0) return text;
    const point = text.indexOf('.');
    return point === -1 ? `${text}.${'0'.repeat(decimalPlaces)}` : text.padEnd(point + 1 + decimalPlaces, '0');
}
