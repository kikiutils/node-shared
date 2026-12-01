import { vi } from 'vitest';

/** Real timers stay active for stream I/O. */
export function useFakeClock(time: Date | number = 0) {
    vi.useFakeTimers({
        toFake: [
            'Date',
            'performance',
        ],
    });

    vi.setSystemTime(time);
}
