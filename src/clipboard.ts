// Clipboard writes require a secure context and may require user activation.

/** The browser must support the blob's MIME type for clipboard writes. */
export async function copyBlobToClipboard(blob: Blob, options?: ClipboardItemOptions) {
    try {
        await navigator.clipboard.write([new ClipboardItem({ [blob.type]: blob }, options)]);
        return true;
    } catch {
        return false;
    }
}

/**
 * Pass a pending `Promise<string>` instead of awaiting it first: the clipboard write starts synchronously
 * within the user activation, which Safari requires, and the text is filled in once the promise resolves.
 */
export async function copyTextToClipboard(text: Promise<string> | string) {
    try {
        if (typeof text === 'string') await navigator.clipboard.writeText(text);
        else {
            const blob = text.then((value) => new Blob([value], { type: 'text/plain' }));
            blob.catch(() => {
                // write() still receives the rejection; this only avoids an unhandled rejection when write() is never reached.
            });

            await navigator.clipboard.write([new ClipboardItem({ 'text/plain': blob })]);
        }

        return true;
    } catch {
        return false;
    }
}
