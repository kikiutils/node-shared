// @vitest-environment jsdom

import { setImmediate } from 'node:timers/promises';

import {
    afterEach,
    beforeEach,
    describe,
    it,
    vi,
} from 'vitest';

import {
    copyBlobToClipboard,
    copyTextToClipboard,
} from '../src/clipboard';

const originalClipboard = Object.getOwnPropertyDescriptor(navigator, 'clipboard');

class TestClipboardItem {
    // Public instance properties
    readonly data: Record<string, Blob | Promise<Blob>>;
    readonly options?: ClipboardItemOptions;

    // Constructor
    constructor(data: Record<string, Blob | Promise<Blob>>, options?: ClipboardItemOptions) {
        this.data = data;
        this.options = options;
    }
}

function setClipboard(value: unknown) {
    Object.defineProperty(
        navigator,
        'clipboard',
        {
            configurable: true,
            value,
        },
    );
}

beforeEach(() => {
    vi.stubGlobal('ClipboardItem', TestClipboardItem);
});

afterEach(() => {
    if (originalClipboard) Object.defineProperty(navigator, 'clipboard', originalClipboard);
    else Reflect.deleteProperty(navigator, 'clipboard');
});

describe('copyBlobToClipboard', () => {
    it('should copy a blob with ClipboardItem', async ({ expect }) => {
        const write = vi.fn(async (items: TestClipboardItem[]) => items);
        setClipboard({ write });

        const blob = new Blob(['hello'], { type: 'text/plain' });
        const options = { presentationStyle: 'inline' } as ClipboardItemOptions;

        await expect(copyBlobToClipboard(blob, options)).resolves.toBe(true);
        expect(write).toHaveBeenCalledTimes(1);
        const items = write.mock.calls[0]![0];

        expect(items).toHaveLength(1);
        expect(items[0]).toBeInstanceOf(TestClipboardItem);
        expect(items[0]!.data).toEqual({ 'text/plain': blob });
        expect(items[0]!.options).toBe(options);
    });

    it.for([
        {
            clipboard: {},
            name: 'unavailable',
        },
        {
            clipboard: { write: vi.fn<Clipboard['write']>().mockRejectedValue(new Error('denied')) },
            name: 'rejected',
        },
    ])('should resolve to false when clipboard.write is $name', async ({ clipboard }, { expect }) => {
        setClipboard(clipboard);

        await expect(copyBlobToClipboard(new Blob(['hello'], { type: 'text/plain' }))).resolves.toBe(false);
    });

    it('should resolve to false without writing when ClipboardItem construction fails', async ({ expect }) => {
        const write = vi.fn<Clipboard['write']>();
        setClipboard({ write });
        vi.stubGlobal(
            'ClipboardItem',
            // eslint-disable-next-line prefer-arrow-callback -- ClipboardItem must be constructible.
            function UnsupportedClipboardItem() {
                throw new Error('Unsupported format');
            },
        );

        await expect(copyBlobToClipboard(new Blob(['hello']))).resolves.toBe(false);

        expect(write).not.toHaveBeenCalled();
    });
});

describe('copyTextToClipboard', () => {
    it('should copy text with navigator clipboard', async ({ expect }) => {
        const writeText = vi.fn(async () => undefined);
        setClipboard({ writeText });

        await expect(copyTextToClipboard('hello')).resolves.toBe(true);
        expect(writeText).toHaveBeenCalledWith('hello');
    });

    it('should not report success for an empty selection even when the copy command succeeds', async ({
        expect,
        onTestFinished,
    }) => {
        setClipboard(undefined);
        Object.assign(document, { execCommand: () => true });
        onTestFinished(() => {
            Reflect.deleteProperty(document, 'execCommand');
        });

        await expect(copyTextToClipboard('first')).resolves.toBe(true);
        await expect(copyTextToClipboard('')).resolves.toBe(false);
    });

    it.for([
        undefined,
        { writeText: vi.fn<Clipboard['writeText']>().mockRejectedValue(new Error('denied')) },
    ])('should resolve to false when neither copy API exists or writeText rejects: %j', async (clipboard, { expect }) => {
        setClipboard(clipboard);

        await expect(copyTextToClipboard('hello')).resolves.toBe(false);
    });

    it('should start clipboard.write before the text promise resolves', async ({ expect }) => {
        const write = vi.fn(async (items: TestClipboardItem[]) => {
            await items[0]!.data['text/plain'];
        });

        setClipboard({ write });
        const { promise, resolve } = Promise.withResolvers<string>();
        const result = copyTextToClipboard(promise);

        expect(write).toHaveBeenCalledTimes(1);
        resolve('hello');
        await expect(result).resolves.toBe(true);
        const blob = await write.mock.calls[0]![0][0]!.data['text/plain']!;

        expect(blob.type).toBe('text/plain');
        await expect(blob.text()).resolves.toBe('hello');
    });

    it('should resolve to false when the text promise rejects', async ({ expect }) => {
        setClipboard({
            write: async (items: TestClipboardItem[]) => {
                await items[0]!.data['text/plain'];
            },
        });

        await expect(copyTextToClipboard(Promise.reject(new Error('request failed')))).resolves.toBe(false);
    });

    it('should not leave an unhandled rejection when the clipboard API is unavailable', async ({ expect }) => {
        setClipboard(undefined);
        const onUnhandledRejection = vi.fn<(reason: unknown) => void>();
        process.on('unhandledRejection', onUnhandledRejection);
        const { promise, reject } = Promise.withResolvers<string>();

        await expect(copyTextToClipboard(promise)).resolves.toBe(false);
        reject(new Error('request failed'));
        await setImmediate();
        process.off('unhandledRejection', onUnhandledRejection);

        expect(onUnhandledRejection).not.toHaveBeenCalled();
    });
});
