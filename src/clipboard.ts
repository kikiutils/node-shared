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

export async function copyTextToClipboard(text: string) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        return false;
    }
}
