export function extractFirstValue<T>(value: readonly T[] | T): T | undefined;
export function extractFirstValue<T, D>(value: readonly T[] | T, fallback: D): D | NonNullable<T>;
export function extractFirstValue<T, D>(value: readonly T[] | T, fallback?: D) {
    // `Array.isArray()` narrows a readonly array to `any[]`.
    return (Array.isArray(value) ? (value as readonly T[])[0] : value as T) ?? fallback;
}

export function getErrorMessage(error: unknown) {
    return error instanceof Error ? error.message : String(error);
}
