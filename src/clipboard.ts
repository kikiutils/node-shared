/** Requires a secure context and support for the blob's MIME type. Browsers may require user activation. */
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
 * Only strings can use the synchronous fallback when the Clipboard API is unavailable or rejects.
 * For async text, pass the pending promise directly so the write starts during user activation as Safari requires.
 */
export async function copyTextToClipboard(text: Promise<string> | string) {
    try {
        if (typeof text === 'string') {
            try {
                // eslint-disable-next-line no-restricted-syntax -- The rule directs text writes here.
                await navigator.clipboard.writeText(text);
            } catch {
                // Chromium can still copy this way when permission or permissions policy blocks writeText().
                return copyTextWithExecCommand(text);
            }
        } else {
            const blob = text.then((value) => new Blob([value], { type: 'text/plain' }));
            blob.catch(() => {
                // Observe rejections even if setup fails before write() receives the promise.
            });

            // eslint-disable-next-line no-restricted-syntax -- The rule directs text writes here.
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

        // eslint-disable-next-line ts/no-deprecated -- The async Clipboard API is unavailable in insecure contexts and can be denied.
        return document.execCommand('copy');
    } finally {
        textarea.remove();
        if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
    }
}
