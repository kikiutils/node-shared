// The async Clipboard API requires a secure context and may require user activation.

/** The browser must support the blob's MIME type for clipboard writes. */
export async function copyBlobToClipboard(blob: Blob, options?: ClipboardItemOptions) {
    try {
        // eslint-disable-next-line no-restricted-syntax -- The rule directs blob writes here.
        await navigator.clipboard.write([new ClipboardItem({ [blob.type]: blob }, options)]);
        return true;
    } catch {
        return false;
    }
}

/**
 * Outside secure contexts, only strings can use the synchronous fallback during user activation.
 * For async text, pass the pending promise directly so the write starts during user activation as Safari requires.
 */
export async function copyTextToClipboard(text: Promise<string> | string) {
    try {
        if (typeof text === 'string') {
            if (!navigator.clipboard) return copyTextWithExecCommand(text);

            // eslint-disable-next-line no-restricted-syntax -- The rule directs text writes here.
            await navigator.clipboard.writeText(text);
        } else {
            const blob = text.then((value) => new Blob([value], { type: 'text/plain' }));
            blob.catch(() => {
                // write() still receives the rejection; this only avoids an unhandled rejection when write() is never reached.
            });

            // eslint-disable-next-line no-restricted-syntax -- Safari needs the write to start before the promise resolves.
            await navigator.clipboard.write([new ClipboardItem({ 'text/plain': blob })]);
        }

        return true;
    } catch {
        return false;
    }
}

function copyTextWithExecCommand(text: string) {
    // An empty selection can report success without changing the clipboard.
    if (!text) return false;

    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.readOnly = true;
    textarea.style.cssText = 'position: fixed; top: 0; left: -9999px';
    const previousFocus = document.activeElement;
    // A modal dialog makes elements outside it inert.
    const container = previousFocus?.closest('dialog') ?? document.body;
    container.append(textarea);

    try {
        textarea.focus({ preventScroll: true });
        textarea.select();
        if (document.activeElement !== textarea) return false;

        // eslint-disable-next-line ts/no-deprecated -- The async Clipboard API is unavailable in insecure contexts.
        return document.execCommand('copy');
    } finally {
        textarea.remove();
        if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
    }
}
