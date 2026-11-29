import { objectKeys } from 'ts-extras';
import type {
    UnknownRecord,
    ValueOf,
} from 'type-fest';

export function getEnumNumberValues<T extends UnknownRecord>(enumObject: T): Array<Extract<ValueOf<T>, number>> {
    return getEnumValues(enumObject).filter((value): value is Extract<ValueOf<T>, number> => typeof value === 'number');
}

export function getEnumStringValues<T extends UnknownRecord>(enumObject: T): Array<Extract<ValueOf<T>, string>> {
    return getEnumValues(enumObject).filter((value): value is Extract<ValueOf<T>, string> => typeof value === 'string');
}

/**
 * Skips the reverse mappings TypeScript emits for numeric members: numeric keys whose value names a member holding that
 * number. Other numeric keys are kept.
 */
export function getEnumValues<T extends UnknownRecord>(enumObject: T): Array<ValueOf<T>> {
    return objectKeys(enumObject)
        .filter((key) => {
            const value = enumObject[key];
            return typeof value !== 'string' || enumObject[value] !== Number(key);
        })
        .map((key) => enumObject[key] as ValueOf<T>);
}
