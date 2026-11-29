import * as dateFns from 'date-fns';

/**
 * `differenceIn*` methods return this date minus the other date. Arithmetic and `startOf*` / `endOf*` methods return a
 * new `EnhancedDate`, and month and year arithmetic clamps to the destination month's last day; native setters such as
 * `setDate()` still mutate in place and overflow into the next month.
 */
export class EnhancedDate extends Date {
    // A subclass binds the `Date` it extends when the module loads; reading the clock through the global `Date` at call
    // time keeps it in step with fake timers that replace that global.
    constructor(...args: [] | [value: Date | number | string] | [year: number, monthIndex: number, date?: number, hours?: number, minutes?: number, seconds?: number, milliseconds?: number]) {
        if (args.length === 0) super(Date.now());
        else if (args.length === 1) super(args[0]);
        else super(...args);
    }

    static override now() {
        return Date.now();
    }

    static endOfToday(options?: dateFns.EndOfTodayOptions) {
        return new EnhancedDate(dateFns.endOfToday(options));
    }

    static endOfTomorrow(options?: dateFns.EndOfTomorrowOptions) {
        return new EnhancedDate(dateFns.endOfTomorrow(options));
    }

    static endOfYesterday(options?: dateFns.EndOfYesterdayOptions) {
        return new EnhancedDate(dateFns.endOfYesterday(options));
    }

    /** Parses a date with a date-fns pattern; `referenceDate` supplies the fields the pattern does not contain. */
    static fromFormat(
        value: string,
        pattern: string,
        referenceDate: dateFns.DateArg<Date>,
        options?: dateFns.ParseOptions,
    ) {
        return new EnhancedDate(dateFns.parse(value, pattern, referenceDate, options));
    }

    static fromISO(value: string, options?: dateFns.ParseISOOptions) {
        return new EnhancedDate(dateFns.parseISO(value, options));
    }

    static fromUnixSeconds(seconds: number) {
        return new EnhancedDate(seconds * 1000);
    }

    /** Returns the latest date, or `Invalid Date` if the array is empty or contains an invalid date. */
    static max(dates: Array<Date | number>, options?: dateFns.MaxOptions) {
        return new EnhancedDate(dateFns.max(dates, options));
    }

    /** Returns the earliest date, or `Invalid Date` if the array is empty or contains an invalid date. */
    static min(dates: Array<Date | number>, options?: dateFns.MinOptions) {
        return new EnhancedDate(dateFns.min(dates, options));
    }

    static startOfToday(options?: dateFns.StartOfTodayOptions) {
        return new EnhancedDate(dateFns.startOfToday(options));
    }

    static startOfTomorrow(options?: dateFns.StartOfTomorrowOptions) {
        return new EnhancedDate(dateFns.startOfTomorrow(options));
    }

    static startOfYesterday(options?: dateFns.StartOfYesterdayOptions) {
        return new EnhancedDate(dateFns.startOfYesterday(options));
    }

    addDays(amount: number, options?: dateFns.AddDaysOptions) {
        return new EnhancedDate(dateFns.addDays(this, amount, options));
    }

    addHours(amount: number, options?: dateFns.AddHoursOptions) {
        return new EnhancedDate(dateFns.addHours(this, amount, options));
    }

    addMilliseconds(amount: number, options?: dateFns.AddMillisecondsOptions) {
        return new EnhancedDate(dateFns.addMilliseconds(this, amount, options));
    }

    addMinutes(amount: number, options?: dateFns.AddMinutesOptions) {
        return new EnhancedDate(dateFns.addMinutes(this, amount, options));
    }

    addMonths(amount: number, options?: dateFns.AddMonthsOptions) {
        return new EnhancedDate(dateFns.addMonths(this, amount, options));
    }

    addSeconds(amount: number, options?: dateFns.AddSecondsOptions) {
        return new EnhancedDate(dateFns.addSeconds(this, amount, options));
    }

    addWeeks(amount: number, options?: dateFns.AddWeeksOptions) {
        return new EnhancedDate(dateFns.addWeeks(this, amount, options));
    }

    addYears(amount: number, options?: dateFns.AddYearsOptions) {
        return new EnhancedDate(dateFns.addYears(this, amount, options));
    }

    clone() {
        return new EnhancedDate(this.getTime());
    }

    differenceInCalendarDays(other: dateFns.DateArg<Date>, options?: dateFns.DifferenceInCalendarDaysOptions) {
        return dateFns.differenceInCalendarDays(this, other, options);
    }

    differenceInCalendarWeeks(other: dateFns.DateArg<Date>, options?: dateFns.DifferenceInCalendarWeeksOptions) {
        return dateFns.differenceInCalendarWeeks(this, other, options);
    }

    differenceInMinutes(other: dateFns.DateArg<Date>, options?: dateFns.DifferenceInMinutesOptions) {
        return dateFns.differenceInMinutes(this, other, options);
    }

    differenceInSeconds(other: dateFns.DateArg<Date>, options?: dateFns.DifferenceInSecondsOptions) {
        return dateFns.differenceInSeconds(this, other, options);
    }

    endOfDay(options?: dateFns.EndOfDayOptions) {
        return new EnhancedDate(dateFns.endOfDay(this, options));
    }

    endOfMinute(options?: dateFns.EndOfMinuteOptions) {
        return new EnhancedDate(dateFns.endOfMinute(this, options));
    }

    endOfMonth(options?: dateFns.EndOfMonthOptions) {
        return new EnhancedDate(dateFns.endOfMonth(this, options));
    }

    endOfWeek(options?: dateFns.EndOfWeekOptions) {
        return new EnhancedDate(dateFns.endOfWeek(this, options));
    }

    format(pattern: string = 'yyyy-MM-dd HH:mm:ss', options?: dateFns.FormatOptions) {
        return dateFns.format(this, pattern, options);
    }

    formatDistanceToNow(options?: dateFns.FormatDistanceToNowOptions) {
        return dateFns.formatDistanceToNow(this, options);
    }

    getUnixTime() {
        return dateFns.getUnixTime(this);
    }

    isAfter(other: dateFns.DateArg<Date>) {
        return dateFns.isAfter(this, other);
    }

    isBefore(other: dateFns.DateArg<Date>) {
        return dateFns.isBefore(this, other);
    }

    isEqual(other: dateFns.DateArg<Date>) {
        return dateFns.isEqual(this, other);
    }

    isFuture() {
        return dateFns.isFuture(this);
    }

    isSameDay(other: dateFns.DateArg<Date>, options?: dateFns.IsSameDayOptions) {
        return dateFns.isSameDay(this, other, options);
    }

    isSameMinute(other: dateFns.DateArg<Date>) {
        return dateFns.isSameMinute(this, other);
    }

    isToday(options?: dateFns.IsTodayOptions) {
        return dateFns.isToday(this, options);
    }

    isTomorrow(options?: dateFns.IsTomorrowOptions) {
        return dateFns.isTomorrow(this, options);
    }

    isValid() {
        return dateFns.isValid(this);
    }

    startOfDay(options?: dateFns.StartOfDayOptions) {
        return new EnhancedDate(dateFns.startOfDay(this, options));
    }

    startOfMinute(options?: dateFns.StartOfMinuteOptions) {
        return new EnhancedDate(dateFns.startOfMinute(this, options));
    }

    startOfMonth(options?: dateFns.StartOfMonthOptions<Date>) {
        return new EnhancedDate(dateFns.startOfMonth(this, options));
    }

    startOfWeek(options?: dateFns.StartOfWeekOptions) {
        return new EnhancedDate(dateFns.startOfWeek(this, options));
    }

    subDays(amount: number, options?: dateFns.SubDaysOptions) {
        return new EnhancedDate(dateFns.subDays(this, amount, options));
    }

    subHours(amount: number, options?: dateFns.SubHoursOptions) {
        return new EnhancedDate(dateFns.subHours(this, amount, options));
    }

    subMilliseconds(amount: number, options?: dateFns.SubMillisecondsOptions) {
        return new EnhancedDate(dateFns.subMilliseconds(this, amount, options));
    }

    subMinutes(amount: number, options?: dateFns.SubMinutesOptions) {
        return new EnhancedDate(dateFns.subMinutes(this, amount, options));
    }

    subMonths(amount: number, options?: dateFns.SubMonthsOptions) {
        return new EnhancedDate(dateFns.subMonths(this, amount, options));
    }

    subSeconds(amount: number, options?: dateFns.SubSecondsOptions) {
        return new EnhancedDate(dateFns.subSeconds(this, amount, options));
    }

    subWeeks(amount: number, options?: dateFns.SubWeeksOptions) {
        return new EnhancedDate(dateFns.subWeeks(this, amount, options));
    }

    subYears(amount: number, options?: dateFns.SubYearsOptions) {
        return new EnhancedDate(dateFns.subYears(this, amount, options));
    }

    toDate() {
        return new Date(this.getTime());
    }
}
