import * as dateFns from 'date-fns';

import { EnhancedDate } from './classes/enhanced-date';

export type DateRangeType = 'lastMonth' | 'lastWeek' | 'thisMonth' | 'thisWeek' | 'today' | 'yesterday';

export function formatDate(
    date: dateFns.DateArg<Date>,
    format: string = 'yyyy-MM-dd HH:mm:ss',
    options?: dateFns.FormatOptions,
) {
    return dateFns.format(date, format, options);
}

/** Invalid dates propagate the formatter's error. */
export function formatOptionalDate(
    date: dateFns.DateArg<Date> | null | undefined,
    format?: string,
    options?: dateFns.FormatOptions,
) {
    return date === null || date === undefined ? '' : formatDate(date, format, options);
}

/** Calendar boundaries follow the system time zone, including daylight saving transitions. */
export function getDateRangeFromDate(
    date: Date,
    type: DateRangeType,
    options?: {
        /** Return the next period's start as an exclusive end. */
        exclusiveEnd?: boolean;
        /** @deprecated Use `exclusiveEnd`. */
        setEndDateToNextDayStart?: boolean;
        weekStartsOn?: dateFns.Day;
    },
) {
    const referenceDate = new EnhancedDate(date);
    const weekOptions = { weekStartsOn: options?.weekStartsOn ?? 1 };
    let nextStartDate: EnhancedDate;
    let startDate: EnhancedDate;
    switch (type) {
        case 'lastMonth':
        case 'thisMonth':
            startDate = (type === 'lastMonth' ? referenceDate.subMonths(1) : referenceDate).startOfMonth();
            nextStartDate = startDate.addMonths(1).startOfMonth();
            break;
        case 'lastWeek':
        case 'thisWeek':
            startDate = (type === 'lastWeek' ? referenceDate.subWeeks(1) : referenceDate).startOfWeek(weekOptions);
            nextStartDate = startDate.addWeeks(1).startOfWeek(weekOptions);
            break;
        case 'today':
        case 'yesterday':
            startDate = (type === 'yesterday' ? referenceDate.subDays(1) : referenceDate).startOfDay();
            nextStartDate = startDate.addDays(1).startOfDay();
            break;
        default: throw new TypeError(`Unsupported date range type: ${type}`);
    }

    // eslint-disable-next-line ts/no-deprecated -- Kept until the deprecated option is removed.
    const exclusiveEnd = options?.exclusiveEnd ?? options?.setEndDateToNextDayStart;
    // Subtracting a millisecond keeps a repeated daylight-saving hour at the end of the range.
    return {
        endDate: exclusiveEnd ? nextStartDate : nextStartDate.subMilliseconds(1),
        startDate,
    };
}

export function getStartOfDayFromToday(offsetDays: number = 0) {
    return new EnhancedDate().addDays(offsetDays).startOfDay();
}
