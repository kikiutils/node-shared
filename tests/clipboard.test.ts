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
    readonly data: Record<string, Blob | Promise<Blob>>;
    readonly options: ClipboardItemOptions | undefined;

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
        const options = { presentationStyle: 'inline' } satisfies ClipboardItemOptions;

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

    it('should copy with execCommand when writeText rejects', async ({ expect, onTestFinished }) => {
        setClipboard({ writeText: vi.fn<Clipboard['writeText']>().mockRejectedValue(new Error('denied')) });
        let selected: string | undefined;
        const copy = vi.fn(() => {
            const field = document.activeElement;
            if (field instanceof HTMLTextAreaElement) selected = field.value.slice(field.selectionStart, field.selectionEnd);
            return true;
        });

        Object.assign(document, { execCommand: copy });
        onTestFinished(() => {
            Reflect.deleteProperty(document, 'execCommand');
        });

        await expect(copyTextToClipboard('denied text')).resolves.toBe(true);
        expect(selected).toBe('denied text');
        expect(copy).toHaveBeenCalledExactlyOnceWith('copy');
    });

    it('should copy the full selection inside a dialog, restore focus and reject empty text', async ({ expect, onTestFinished }) => {
        setClipboard(undefined);
        const dialog = document.createElement('dialog');
        const button = document.createElement('button');
        dialog.append(button);
        document.body.append(dialog);
        dialog.open = true;
        button.focus();
        let selected: string | undefined;
        const copy = vi.fn(() => {
            const field = document.activeElement;
            if (field instanceof HTMLTextAreaElement && dialog.contains(field)) {
                selected = field.value.slice(field.selectionStart, field.selectionEnd);
            }

            return true;
        });

        Object.assign(document, { execCommand: copy });
        onTestFinished(() => {
            dialog.remove();
            Reflect.deleteProperty(document, 'execCommand');
        });

        await expect(copyTextToClipboard('第一行\n😀')).resolves.toBe(true);
        expect(selected).toBe('第一行\n😀');
        expect(document.activeElement).toBe(button);
        expect(document.querySelector('textarea')).toBeNull();
        await expect(copyTextToClipboard('')).resolves.toBe(false);
        expect(copy).toHaveBeenCalledExactlyOnceWith('copy');
    });

    it('should cancel the copy if a focus trap moves focus away from the selection', async ({ expect, onTestFinished }) => {
        setClipboard(undefined);
        const button = document.createElement('button');
        document.body.append(button);
        button.focus();
        const redirectFocus = () => button.focus();
        document.addEventListener('focusin', redirectFocus, { once: true });
        const copy = vi.fn(() => true);
        Object.assign(document, { execCommand: copy });
        onTestFinished(() => {
            document.removeEventListener('focusin', redirectFocus);
            button.remove();
            Reflect.deleteProperty(document, 'execCommand');
        });

        await expect(copyTextToClipboard('blocked')).resolves.toBe(false);
        expect(copy).not.toHaveBeenCalled();
        expect(document.querySelector('textarea')).toBeNull();
        expect(document.activeElement).toBe(button);
    });

    it.for([
        undefined,
        { writeText: vi.fn<Clipboard['writeText']>().mockRejectedValue(new Error('denied')) },
    ])('should resolve to false when execCommand is missing and writeText is missing or rejects: %j', async (clipboard, { expect }) => {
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
