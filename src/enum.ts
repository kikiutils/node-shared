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

export function getEnumValues<T extends UnknownRecord>(enumObject: T): Array<ValueOf<T>> {
    return objectKeys(enumObject)
        .filter((key) => {
            const value = enumObject[key];
            if (typeof value !== 'string') return true;
            const forwardValue = enumObject[value];
            // TypeScript emits a reverse mapping under the string form of each numeric member.
            return typeof forwardValue !== 'number' || String(forwardValue) !== key;
        })
        .map((key) => enumObject[key] as ValueOf<T>);
}
