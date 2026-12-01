/* eslint-disable regexp/prefer-character-class -- V8 fails to match `[\p{...}]$` against supplementary-plane characters. */
const cjkEndRegExp = /(?:\p{Script=Bopomofo}|\p{Script=Han}|\p{Script=Hiragana}|\p{Script=Katakana})$/u;
const cjkStartRegExp = /^(?:\p{Script=Bopomofo}|\p{Script=Han}|\p{Script=Hiragana}|\p{Script=Katakana})/u;
/* eslint-enable regexp/prefer-character-class */

const latinEndRegExp = /[\da-z]$/i;
const latinStartRegExp = /^[\da-z]/i;

/** Hangul is excluded because Korean already separates words with spaces. */
export function joinCjkText(...parts: string[]) {
    let text = '';
    if (parts.length) text += parts[0];
    let previous = text;
    for (let index = 1; index < parts.length; index++) {
        const part = parts[index]!;
        const needsSpace = (cjkEndRegExp.test(previous) && latinStartRegExp.test(part))
          || (latinEndRegExp.test(previous) && cjkStartRegExp.test(part));

        let chunk = '';
        chunk += needsSpace ? ` ${part}` : part;
        if (!chunk) continue;
        text += chunk;
        // A surrogate pair can straddle two parts.
        previous = chunk.length === 1 ? previous.slice(-1) + chunk : chunk;
    }

    return text;
}
