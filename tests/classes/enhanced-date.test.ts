import { fr } from 'date-fns/locale';
import {
    afterEach,
    describe,
    it,
    vi,
} from 'vitest';

import { EnhancedDate } from '../../src/classes/enhanced-date';

const baseDate = new Date(2024, 1, 14, 13, 45, 30, 123);

describe('class EnhancedDate', () => {
    describe('current time', () => {
        afterEach(() => {
            vi.useRealTimers();
        });

        it('should read the fake clock installed after the class is defined', ({ expect }) => {
            vi.useFakeTimers();
            vi.setSystemTime(baseDate);

            expect(new EnhancedDate().getTime()).toBe(baseDate.getTime());
            expect(EnhancedDate.now()).toBe(baseDate.getTime());
        });
    });

    describe('immutable operations', () => {
        it.for([
            {
                args: [3],
                expected: new Date(2024, 1, 17, 13, 45, 30, 123),
                from: baseDate,
                method: 'addDays',
            },
            {
                args: [2],
                expected: new Date(2024, 1, 14, 15, 45, 30, 123),
                from: baseDate,
                method: 'addHours',
            },
            {
                args: [1],
                expected: new Date(2024, 1, 29, 12),
                from: new Date(2024, 0, 31, 12),
                method: 'addMonths',
            },
            {
                args: [1],
                expected: new Date(2024, 1, 7, 13, 45, 30, 123),
                from: baseDate,
                method: 'subWeeks',
            },
            {
                args: [1],
                expected: new Date(2023, 1, 28, 12),
                from: new Date(2024, 1, 29, 12),
                method: 'subYears',
            },
            {
                args: [],
                expected: new Date(2024, 1, 14, 23, 59, 59, 999),
                from: baseDate,
                method: 'endOfDay',
            },
            {
                args: [],
                expected: new Date(2024, 1, 29, 23, 59, 59, 999),
                from: baseDate,
                method: 'endOfMonth',
            },
            {
                args: [],
                expected: new Date(2024, 1, 11),
                from: baseDate,
                method: 'startOfWeek',
            },
        ] as const)('should return an independent date from $method', (
            {
                args,
                expected,
                from,
                method,
            },
            { expect },
        ) => {
            const date = new EnhancedDate(from);
            const originalTime = date.getTime();
            const result = (date[method] as (...values: readonly unknown[]) => EnhancedDate)(...args);

            expect(result).toBeInstanceOf(EnhancedDate);
            expect(result).not.toBe(date);
            expect(result.getTime()).toBe(expected.getTime());
            expect(date.getTime()).toBe(originalTime);
        });

        it.for([
            {
                input: new Date(2026, 2, 7, 12),
                name: 'spring-forward transition',
                next: new Date(2026, 2, 8, 12),
            },
            {
                input: new Date(2026, 9, 31, 12),
                name: 'fall-back transition',
                next: new Date(2026, 10, 1, 12),
            },
        ])('should add calendar days but elapsed hours across the $name', ({ input, next }, { expect, skip }) => {
            skip(input.getTimezoneOffset() === next.getTimezoneOffset(), 'The time zone has no transition on these dates');

            const date = new EnhancedDate(input);
            const nextDay = date.addDays(1);
            const elapsedDay = date.addHours(24);

            expect(nextDay.getTime()).toBe(next.getTime());
            expect(elapsedDay.getTime()).toBe(input.getTime() + 86_400_000);
            expect(date.getTime()).toBe(input.getTime());
        });

        it('should forward week and context options to boundary results', ({ expect }) => {
            const date = new EnhancedDate(2026, 0, 7, 12, 34, 56, 789);
            const evening = new EnhancedDate(2026, 0, 15, 20);
            const halfDay = 12 * 3_600_000;
            const shiftByHalfDay = (value: Date | number | string) => new Date(new Date(value).getTime() + halfDay);

            expect(date.startOfWeek({ weekStartsOn: 1 }).getTime()).toBe(new Date(2026, 0, 5).getTime());
            expect(date.endOfWeek({ weekStartsOn: 1 }).getTime())
                .toBe(new Date(2026, 0, 11, 23, 59, 59, 999).getTime());

            expect(evening.startOfDay().getDate()).toBe(15);
            expect(evening.startOfDay({ in: shiftByHalfDay }).getDate()).toBe(16);
        });

        it('should distinguish EnhancedDate clones from independent plain Date copies', ({ expect }) => {
            const date = new EnhancedDate(2026, 0, 15);
            const clone = date.clone();
            const native = date.toDate();

            expect(clone).toBeInstanceOf(EnhancedDate);
            expect(native.constructor).toBe(Date);
            expect(clone.getTime()).toBe(date.getTime());
            expect(native.getTime()).toBe(date.getTime());

            clone.setDate(16);
            native.setDate(17);

            expect(date.getDate()).toBe(15);
        });
    });

    describe('factories and formatting', () => {
        it.for([
            {
                seconds: 1_700_000_000.5,
                timestamp: 1_700_000_000_500,
                wholeSeconds: 1_700_000_000,
            },
            {
                seconds: 0,
                timestamp: 0,
                wholeSeconds: 0,
            },
            {
                seconds: -1.5,
                timestamp: -1500,
                wholeSeconds: -1,
            },
        ])('should convert $seconds Unix seconds to milliseconds and back to whole seconds', (
            {
                seconds,
                timestamp,
                wholeSeconds,
            },
            { expect },
        ) => {
            const date = EnhancedDate.fromUnixSeconds(seconds);

            expect(date).toBeInstanceOf(EnhancedDate);
            expect(date.getTime()).toBe(timestamp);
            expect(date.getUnixTime()).toBe(wholeSeconds);
        });

        it('should parse with the reference date and forward parse options', ({ expect }) => {
            const iso = EnhancedDate.fromISO('2024-02-29');
            const formatted = EnhancedDate.fromFormat('28 février', 'dd MMMM', new Date(2026, 0, 1), { locale: fr });

            expect(iso).toBeInstanceOf(EnhancedDate);
            expect(iso.getTime()).toBe(new Date(2024, 1, 29).getTime());
            expect(formatted).toBeInstanceOf(EnhancedDate);
            expect(formatted.getTime()).toBe(new Date(2026, 1, 28).getTime());
        });

        it('should apply the default pattern and forward explicit patterns and options', ({ expect }) => {
            const date = new EnhancedDate(2026, 0, 15, 12, 34, 56);

            expect(date.format()).toBe('2026-01-15 12:34:56');
            expect(date.format('yyyy/MM/dd')).toBe('2026/01/15');
            expect(date.format('MMMM', { locale: fr })).toBe('janvier');
        });

        it('should keep invalid dates invalid through copies and arithmetic', ({ expect }) => {
            const date = EnhancedDate.fromISO('not-a-date');

            expect(date.isValid()).toBe(false);
            expect(date.clone().isValid()).toBe(false);
            expect(Number.isNaN(date.toDate().getTime())).toBe(true);
            expect(date.addDays(1).isValid()).toBe(false);
            expect(date.startOfDay().isValid()).toBe(false);
        });
    });

    describe('comparison and differences', () => {
        it('should compare this date against the other date', ({ expect }) => {
            const earlier = new EnhancedDate(2026, 0, 15, 12);
            const later = earlier.addMinutes(1);

            expect(later.isAfter(earlier)).toBe(true);
            expect(earlier.isAfter(later)).toBe(false);
            expect(earlier.isBefore(later)).toBe(true);
            expect(later.isBefore(earlier)).toBe(false);
        });

        it('should return this date minus the other date from difference methods', ({ expect }) => {
            const date = new EnhancedDate(2026, 0, 10, 23, 59);
            const later = date.addSeconds(90);

            expect(date.differenceInMinutes(later)).toBe(-1);
            expect(later.differenceInMinutes(date)).toBe(1);
            expect(later.differenceInSeconds(date)).toBe(90);
            expect(date.differenceInSeconds(later)).toBe(-90);
            expect(later.differenceInCalendarDays(date)).toBe(1);
            expect(date.differenceInCalendarDays(later)).toBe(-1);
            expect(later.differenceInCalendarWeeks(date)).toBe(1);
            expect(date.differenceInCalendarWeeks(later)).toBe(-1);
        });
    });
});
