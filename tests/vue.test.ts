import {
    beforeEach,
    describe,
    expectTypeOf,
    it,
    vi,
} from 'vitest';
import { shallowRef } from 'vue';

import { usePreserveScroll } from '../src/vue';

const lifecycleCallbacks = vi.hoisted(() => ({
    activated: [] as Array<() => void>,
    beforeRouteLeave: [] as Array<() => void>,
}));

vi.mock(
    'vue',
    async (importActual) => {
        const actual = await importActual<typeof import('vue')>();
        return {
            ...actual,
            onActivated: (callback: () => void) => lifecycleCallbacks.activated.push(callback),
        };
    },
);

vi.mock(
    'vue-router',
    () => ({ onBeforeRouteLeave: (callback: () => void) => lifecycleCallbacks.beforeRouteLeave.push(callback) }),
);

beforeEach(() => {
    lifecycleCallbacks.activated.length = 0;
    lifecycleCallbacks.beforeRouteLeave.length = 0;
});

describe('usePreserveScroll', () => {
    it('should save scroll on route leave and restore it on activation', ({ expect }) => {
        const element = {
            scrollLeft: 12,
            scrollTop: 34,
        };

        const containerRef = shallowRef<null | SVGElement>(element as SVGElement);

        expectTypeOf(usePreserveScroll).toBeCallableWith(containerRef);
        usePreserveScroll(containerRef);

        expect(lifecycleCallbacks.activated).toHaveLength(1);
        expect(lifecycleCallbacks.beforeRouteLeave).toHaveLength(1);

        lifecycleCallbacks.beforeRouteLeave[0]!();
        element.scrollLeft = 0;
        element.scrollTop = 0;
        lifecycleCallbacks.activated[0]!();

        expect(element.scrollLeft).toBe(12);
        expect(element.scrollTop).toBe(34);
    });

    it('should skip restoration without a container and reset the saved offsets when leaving without one', ({ expect }) => {
        const element = {
            scrollLeft: 12,
            scrollTop: 34,
        };

        const containerRef = shallowRef<HTMLElement | null>(element as HTMLElement);

        usePreserveScroll(containerRef);

        lifecycleCallbacks.beforeRouteLeave[0]!();
        containerRef.value = null;
        lifecycleCallbacks.beforeRouteLeave[0]!();
        lifecycleCallbacks.activated[0]!();

        containerRef.value = element as HTMLElement;
        lifecycleCallbacks.activated[0]!();

        expect(containerRef.value.scrollLeft).toBe(0);
        expect(containerRef.value.scrollTop).toBe(0);
    });
});
