import { Buffer } from 'node:buffer';
import { randomBytes } from 'node:crypto';
import type { Abortable } from 'node:events';
import {
    createReadStream,
    createWriteStream,
    openAsBlob,
} from 'node:fs';
import type * as fs from 'node:fs';
import * as fsp from 'node:fs/promises';
import * as nodePath from 'node:path';
import { fileURLToPath } from 'node:url';

type DropFirstParameters<T extends (...args: never) => unknown> = Parameters<T> extends [unknown, ...infer R] ? R : never;

/** `file:` URL objects are converted to file system paths, while `file:` strings are plain path text. */
export type PathLike = fs.PathLike | Path;

export type PathWatchOptions = Omit<fsp.WatchOptions, 'encoding' | 'overflow'> & {
    encoding?: BufferEncoding;
    overflow?: 'error' | 'ignore';
};

export interface ReplaceFileOptions {
    gid?: number;
    mode?: fs.Mode;
    uid?: number;
}

/** Renaming a file leaves its `Path` pointing to the original location. */
export class Path {
    readonly #value: string;

    constructor(...paths: PathLike[]) {
        this.#value = paths.length === 1 ? nodePath.join(toPathString(paths[0]!)) : nodePath.join(...paths.map(toPathString));
    }

    #hasSeparator(value: string) {
        return value.includes('/') || value.includes(nodePath.sep);
    }

    // A sibling keeps the rename on one file system, which makes it atomic.
    async #replaceWithTemporary(create: (temporaryPath: string) => Promise<void>) {
        const temporaryPath = this.withName(`.${process.pid}-${randomBytes(6).toString('hex')}.tmp`).value;
        try {
            await create(temporaryPath);
            await fsp.rename(temporaryPath, this.#value);
        } catch (error) {
            await fsp.rm(temporaryPath, { force: true });
            throw error;
        }
    }

    get parent() {
        return this.dirname();
    }

    get stem() {
        return nodePath.parse(this.#value).name;
    }

    get value() {
        return this.#value;
    }

    static format(pathObject: nodePath.FormatInputPathObject) {
        return new Path(nodePath.format(pathObject));
    }

    /** The random suffix is appended directly to the normalized prefix. */
    static async mkdtemp(prefix: PathLike) {
        // Bun requires a non-empty prefix even when creating the directory in the current directory.
        const value = toPathString(prefix) || `.${nodePath.sep}`;
        return new Path(await fsp.mkdtemp(nodePath.normalize(value)));
    }

    /**
     * Like `mkdtemp`, but `await using` removes the directory recursively at scope exit, as `fsPromises.mkdtempDisposable` does; a directory already moved away is skipped.
     */
    static async mkdtempDisposable(prefix: PathLike): Promise<AsyncDisposable & Path> {
        const path = await Path.mkdtemp(prefix);
        // Resolved now so a later `process.chdir` cannot redirect the recursive removal.
        const absolutePath = path.resolve();
        return Object.assign(
            path,
            {
                async [Symbol.asyncDispose]() {
                    await absolutePath.remove();
                },
            },
        );
    }

    /** Later absolute segments are appended before the result is resolved. */
    static resolve(...paths: PathLike[]) {
        return new Path(...paths).resolve();
    }

    [Symbol.for('nodejs.util.inspect.custom')]() {
        return this.#value;
    }

    [Symbol.toPrimitive](hint: string) {
        if (hint === 'number') throw new TypeError('Cannot convert a Path to a number');
        return this.#value;
    }

    basename(suffix?: string) {
        return nodePath.basename(this.#value, suffix);
    }

    dirname() {
        return new Path(nodePath.dirname(this.#value));
    }

    extname() {
        return nodePath.extname(this.#value);
    }

    isAbsolute() {
        return nodePath.isAbsolute(this.#value);
    }

    matchesGlob(pattern: string) {
        return nodePath.matchesGlob(this.#value, pattern);
    }

    normalize() {
        return new Path(nodePath.normalize(this.#value));
    }

    join(...paths: PathLike[]) {
        return new Path(this.#value, ...paths);
    }

    parse() {
        return nodePath.parse(this.#value);
    }

    relative(to: PathLike) {
        return new Path(nodePath.relative(this.#value, toPathString(to)));
    }

    resolve() {
        return new Path(nodePath.resolve(this.#value));
    }

    toJSON() {
        return this.#value;
    }

    toNamespacedPath() {
        return new Path(nodePath.toNamespacedPath(this.#value));
    }

    toString() {
        return this.#value;
    }

    /** An empty string removes the last extension. */
    withExtension(extension: string) {
        if (extension && (!extension.startsWith('.') || extension === '.' || this.#hasSeparator(extension))) {
            throw new TypeError(`Invalid extension: ${extension}`);
        }

        return this.withName(`${this.stem}${extension}`);
    }

    withName(name: string) {
        if (!name || name === '.' || name === '..' || this.#hasSeparator(name)) {
            throw new TypeError(`Invalid final component: ${name}`);
        }

        const parsed = nodePath.parse(this.#value);
        if (!parsed.base || parsed.base === '.' || parsed.base === '..') {
            throw new TypeError(`Path has no final component: ${this.#value}`);
        }

        // `format` keeps drive-relative roots such as `C:` intact, whereas `join` would anchor them.
        return new Path(
            nodePath.format({
                base: name,
                dir: parsed.dir,
                root: parsed.root,
            }),
        );
    }

    /** Bun resolves `null` instead of `undefined`. */
    async access(...args: DropFirstParameters<typeof fsp.access>) {
        return await fsp.access(this.#value, ...args);
    }

    async appendFile(...args: DropFirstParameters<typeof fsp.appendFile>) {
        return await fsp.appendFile(this.#value, ...args);
    }

    async chmod(...args: DropFirstParameters<typeof fsp.chmod>) {
        return await fsp.chmod(this.#value, ...args);
    }

    async chown(...args: DropFirstParameters<typeof fsp.chown>) {
        return await fsp.chown(this.#value, ...args);
    }

    async copyFile(destination: PathLike, mode?: number) {
        return await fsp.copyFile(this.#value, toPathString(destination), mode);
    }

    async cp(destination: PathLike, opts?: fs.CopyOptions) {
        return await fsp.cp(this.#value, toPathString(destination), opts);
    }

    createReadStream(...args: DropFirstParameters<typeof createReadStream>) {
        return createReadStream(this.#value, ...args);
    }

    createWriteStream(...args: DropFirstParameters<typeof createWriteStream>) {
        return createWriteStream(this.#value, ...args);
    }

    /** A symbolic link whose target is missing resolves to `false`. */
    async exists() {
        return await this.stat({ throwIfNoEntry: false }) !== undefined;
    }

    /** String matches for relative patterns are relative to this path. */
    glob(
        pattern: readonly string[] | string,
        options?: Omit<fs.GlobOptionsWithoutFileTypes, 'cwd'>,
    ): NodeJS.AsyncIterator<string>;
    glob(
        pattern: readonly string[] | string,
        options: Omit<fs.GlobOptionsWithFileTypes, 'cwd'>,
    ): NodeJS.AsyncIterator<fs.Dirent>;
    glob(
        pattern: readonly string[] | string,
        options?: Omit<fs.GlobOptions, 'cwd'>,
    ): NodeJS.AsyncIterator<fs.Dirent | string>;
    glob(pattern: readonly string[] | string, options?: unknown): unknown {
        return fsp.glob(
            pattern,
            {
                ...options as fs.GlobOptions | undefined,
                cwd: this.#value,
            },
        );
    }

    /** Creates this path as a hard link to `existingPath`. */
    async hardLinkTo(existingPath: PathLike) {
        return await fsp.link(toPathString(existingPath), this.#value);
    }

    async isDirectory() {
        return (await this.stat({ throwIfNoEntry: false }))?.isDirectory() ?? false;
    }

    async isFile() {
        return (await this.stat({ throwIfNoEntry: false }))?.isFile() ?? false;
    }

    async isSymbolicLink() {
        return (await this.lstat({ throwIfNoEntry: false }))?.isSymbolicLink() ?? false;
    }

    async lchown(...args: DropFirstParameters<typeof fsp.lchown>) {
        return await fsp.lchown(this.#value, ...args);
    }

    lstat(
        opts?: fs.StatOptions & {
            bigint?: false | undefined;
            throwIfNoEntry?: true;
        },
    ): Promise<fs.Stats>;
    lstat(
        opts: fs.StatOptions & {
            bigint: true;
            throwIfNoEntry?: true;
        },
    ): Promise<fs.BigIntStats>;
    lstat(
        opts: fs.StatOptions & {
            bigint?: false | undefined;
            throwIfNoEntry: false;
        },
    ): Promise<fs.Stats | undefined>;
    lstat(
        opts: fs.StatOptions & {
            bigint: true;
            throwIfNoEntry: false;
        },
    ): Promise<fs.BigIntStats | undefined>;
    lstat(opts: fs.StatOptions & { throwIfNoEntry?: true }): Promise<fs.BigIntStats | fs.Stats>;
    lstat(opts?: fs.StatOptions): Promise<fs.BigIntStats | fs.Stats | undefined>;
    async lstat(opts?: fs.StatOptions): Promise<fs.BigIntStats | fs.Stats | undefined> {
        return await readStats(fsp.lstat, this.#value, opts);
    }

    async lutimes(...args: DropFirstParameters<typeof fsp.lutimes>) {
        return await fsp.lutimes(this.#value, ...args);
    }

    /**
     * Recursively creates this directory and sets `mode` on every directory it creates, leaving existing ones untouched.
     * `mkdir` alone masks `mode` by the umask, or by the parent's default ACL.
     */
    async makeDirectory(mode: fs.Mode) {
        // Owner access is needed to create the next level; the chmod pass narrows it afterwards.
        const first = await fsp.mkdir(
            this.#value,
            {
                mode: toModeNumber(mode) | 0o700,
                recursive: true,
            },
        );

        if (first === undefined) return;
        // `mkdir` returns the first directory it created, an ancestor of or equal to this path.
        let directory = first;
        await fsp.chmod(directory, mode);
        // Node.js on Windows returns `first` in `\\?\` form, which `relative` treats as a different root.
        const remaining = nodePath.relative(nodePath.toNamespacedPath(first), nodePath.toNamespacedPath(this.#value));
        for (const segment of remaining.split(nodePath.sep).filter(Boolean)) {
            directory = nodePath.join(directory, segment);
            await fsp.chmod(directory, mode);
        }
    }

    mkdir(options: fs.MakeDirectoryOptions & { recursive: true }): Promise<string | undefined>;
    mkdir(
        options?:
          | (fs.MakeDirectoryOptions & { recursive?: false })
          | fs.Mode
          | null,
    ): Promise<void>;
    mkdir(options?: fs.MakeDirectoryOptions | fs.Mode | null): Promise<string | undefined>;
    async mkdir(options?: unknown): Promise<unknown> {
        return await fsp.mkdir(this.#value, options as fs.MakeDirectoryOptions | fs.Mode | null | undefined);
    }

    async open(...args: DropFirstParameters<typeof fsp.open>) {
        return await fsp.open(this.#value, ...args);
    }

    /** Bun resolves for a missing file and rejects only when the blob is read. */
    async openAsBlob(...args: DropFirstParameters<typeof openAsBlob>) {
        return await openAsBlob(this.#value, ...args);
    }

    async opendir(...args: DropFirstParameters<typeof fsp.opendir>) {
        return await fsp.opendir(this.#value, ...args);
    }

    readdir(
        options?:
          | BufferEncoding
          | (fs.ObjectEncodingOptions & {
              recursive?: boolean;
              withFileTypes?: false;
          })
          | null,
    ): Promise<string[]>;
    readdir(
        options:
          | 'buffer'
          | {
              encoding: 'buffer';
              recursive?: boolean;
              withFileTypes?: false;
          },
    ): Promise<Buffer[]>;
    readdir(
        options: fs.ObjectEncodingOptions & {
            recursive?: boolean;
            withFileTypes: true;
        },
    ): Promise<fs.Dirent[]>;
    /** Bun returns buffers here. */
    readdir(
        options: {
            encoding: 'buffer';
            recursive?: boolean;
            withFileTypes: true;
        },
    ): Promise<Array<fs.Dirent<Buffer>>>;
    readdir(
        options?:
          | 'buffer'
          | ((fs.ObjectEncodingOptions | { encoding: 'buffer' }) & {
              recursive?: boolean;
              withFileTypes?: boolean;
          })
          | BufferEncoding
          | null,
    ): Promise<Array<fs.Dirent<Buffer>> | Buffer[] | fs.Dirent[] | string[]>;
    async readdir(options?: unknown): Promise<unknown> {
        return await fsp.readdir(this.#value, options as Parameters<typeof fsp.readdir>[1]);
    }

    readFile(
        options?:
          | (Abortable & {
              encoding?: null;
              flag?: fs.OpenMode;
          })
          | null,
    ): Promise<Buffer>;
    readFile(
        options:
          | (Abortable & {
              encoding: BufferEncoding;
              flag?: fs.OpenMode;
          })
          | BufferEncoding,
    ): Promise<string>;
    readFile(
        options?:
            | (
              & Abortable
              & fs.ObjectEncodingOptions
              & { flag?: fs.OpenMode }
            )
            | BufferEncoding
            | null,
    ): Promise<Buffer | string>;
    async readFile(options?: unknown): Promise<unknown> {
        return await fsp.readFile(this.#value, options as Parameters<typeof fsp.readFile>[1]);
    }

    readFileIfExists(
        options?:
          | (Abortable & {
              encoding?: null;
              flag?: fs.OpenMode;
          })
          | null,
    ): Promise<Buffer | undefined>;
    readFileIfExists(
        options:
          | (Abortable & {
              encoding: BufferEncoding;
              flag?: fs.OpenMode;
          })
          | BufferEncoding,
    ): Promise<string | undefined>;
    readFileIfExists(
        options?:
            | (
              & Abortable
              & fs.ObjectEncodingOptions
              & { flag?: fs.OpenMode }
            )
            | BufferEncoding
            | null,
    ): Promise<Buffer | string | undefined>;
    /** Resolves `undefined` when the path is missing, matching `exists`, without a separate check that could race with deletion. */
    async readFileIfExists(options?: unknown): Promise<unknown> {
        try {
            return await fsp.readFile(this.#value, options as Parameters<typeof fsp.readFile>[1]);
        } catch (error) {
            if (isMissingEntryError(error)) return undefined;
            throw error;
        }
    }

    readlink(options?: BufferEncoding | fs.ObjectEncodingOptions | null): Promise<string>;
    readlink(options: fs.BufferEncodingOption): Promise<Buffer>;
    readlink(
        options?: BufferEncoding | fs.BufferEncodingOption | fs.ObjectEncodingOptions | null,
    ): Promise<Buffer | string>;
    async readlink(options?: unknown): Promise<unknown> {
        return await fsp.readlink(this.#value, options as Parameters<typeof fsp.readlink>[1]);
    }

    realpath(options?: BufferEncoding | fs.ObjectEncodingOptions | null): Promise<string>;
    realpath(options: fs.BufferEncodingOption): Promise<Buffer>;
    realpath(
        options?: BufferEncoding | fs.BufferEncodingOption | fs.ObjectEncodingOptions | null,
    ): Promise<Buffer | string>;
    async realpath(options?: unknown): Promise<unknown> {
        return await fsp.realpath(this.#value, options as Parameters<typeof fsp.realpath>[1]);
    }

    /** Removes this path and everything under it, like `rm -rf`; a missing path is ignored. Symbolic links are removed, not followed. */
    async remove() {
        await fsp.rm(
            this.#value,
            {
                force: true,
                recursive: true,
            },
        );
    }

    async rename(newPath: PathLike) {
        return await fsp.rename(this.#value, toPathString(newPath));
    }

    /**
     * Writes a sibling temporary file and renames it over this path, so readers see either the old or the new content.
     * Without `mode`, the existing file's permissions are kept and, when running as root, its owner too; otherwise the file gets `mode` or the default permissions and is owned by the writing process.
     * Explicit `uid` and `gid` override the owner, subject to OS permissions.
     * A symbolic link at this path is replaced, not its target.
     * On Windows, only the read-only bit of `mode` applies, owners are ignored, and replacing a read-only or open file fails.
     * Skips the write, keeping the mtime, when a regular file already has the same bytes and the given `mode`, `uid`, and `gid`; string and `ArrayBufferView` data only.
     * @returns Whether the file was written.
     */
    async replaceFile(data: Parameters<fsp.FileHandle['writeFile']>[0], modeOrOptions?: fs.Mode | ReplaceFileOptions) {
        let {
            gid,
            mode,
            uid,
        } = typeof modeOrOptions === 'object' ? modeOrOptions : { mode: modeOrOptions };

        const entry = await this.lstat({ throwIfNoEntry: false });
        if (mode === undefined) {
            const stat = entry?.isSymbolicLink() ? await this.stat({ throwIfNoEntry: false }) : entry;
            mode = stat?.mode;
            // Only root can give the file to another user.
            if (stat && process.geteuid?.() === 0) {
                uid ??= stat.uid;
                gid ??= stat.gid;
            }
        }

        if (typeof mode === 'number') mode &= 0o7777;
        if (entry?.isFile()) {
            let content: Buffer | undefined;
            if (typeof data === 'string') content = Buffer.from(data);
            else if (ArrayBuffer.isView(data)) content = Buffer.from(data.buffer, data.byteOffset, data.byteLength);

            if (
                content?.length === entry.size
                && (entry.mode & 0o7777) === toModeNumber(mode!)
                && (uid === undefined || uid === entry.uid)
                && (gid === undefined || gid === entry.gid)
            ) {
                try {
                    if (content.equals(await fsp.readFile(this.#value))) return false;
                } catch (error) {
                    // The directory may still allow replacing a file this process cannot read.
                    if (!(error instanceof Error && 'code' in error && error.code === 'EACCES')) throw error;
                }
            }
        }

        await this.#replaceWithTemporary(async (temporaryPath) => {
            const handle = await fsp.open(temporaryPath, 'wx', mode);
            try {
                // Before writing, so the data is never readable under the temporary owner, and before the mode, since changing the owner clears the setuid and setgid bits.
                if (uid !== undefined || gid !== undefined) await handle.chown(uid ?? -1, gid ?? -1);
                await handle.writeFile(data);
                // The creation mode is masked by the umask, or by the parent's default ACL.
                if (mode !== undefined) await handle.chmod(mode);
                // Without it, a crash after the rename can leave an empty file on some file systems.
                await handle.sync();
            } finally {
                await handle.close();
            }
        });

        return true;
    }

    /** Creates a sibling temporary symbolic link and renames it over this path. Relative targets resolve from the link's directory. */
    async replaceSymlink(target: PathLike, type?: 'dir' | 'file' | 'junction' | null) {
        await this.#replaceWithTemporary(async (temporaryPath) => {
            await fsp.symlink(toPathString(target), temporaryPath, type);
        });
    }

    async rm(...args: DropFirstParameters<typeof fsp.rm>) {
        return await fsp.rm(this.#value, ...args);
    }

    async rmdir(...args: DropFirstParameters<typeof fsp.rmdir>) {
        return await fsp.rmdir(this.#value, ...args);
    }

    stat(
        opts?: fs.StatOptions & {
            bigint?: false | undefined;
            throwIfNoEntry?: true;
        },
    ): Promise<fs.Stats>;
    stat(
        opts: fs.StatOptions & {
            bigint: true;
            throwIfNoEntry?: true;
        },
    ): Promise<fs.BigIntStats>;
    stat(
        opts: fs.StatOptions & {
            bigint?: false | undefined;
            throwIfNoEntry: false;
        },
    ): Promise<fs.Stats | undefined>;
    stat(
        opts: fs.StatOptions & {
            bigint: true;
            throwIfNoEntry: false;
        },
    ): Promise<fs.BigIntStats | undefined>;
    stat(opts: fs.StatOptions & { throwIfNoEntry?: true }): Promise<fs.BigIntStats | fs.Stats>;
    stat(opts?: fs.StatOptions): Promise<fs.BigIntStats | fs.Stats | undefined>;
    async stat(opts?: fs.StatOptions): Promise<fs.BigIntStats | fs.Stats | undefined> {
        return await readStats(fsp.stat, this.#value, opts);
    }

    statfs(opts?: fs.StatFsOptions & { bigint?: false | undefined }): Promise<fs.StatsFs>;
    statfs(opts: fs.StatFsOptions & { bigint: true }): Promise<fs.BigIntStatsFs>;
    statfs(opts?: fs.StatFsOptions): Promise<fs.BigIntStatsFs | fs.StatsFs>;
    async statfs(opts?: fs.StatFsOptions): Promise<fs.BigIntStatsFs | fs.StatsFs> {
        return await fsp.statfs(this.#value, opts);
    }

    /** Relative targets resolve from the link's directory. */
    async symlinkTo(target: PathLike, type?: 'dir' | 'file' | 'junction' | null) {
        return await fsp.symlink(toPathString(target), this.#value, type);
    }

    async truncate(...args: DropFirstParameters<typeof fsp.truncate>) {
        return await fsp.truncate(this.#value, ...args);
    }

    async unlink() {
        return await fsp.unlink(this.#value);
    }

    async utimes(...args: DropFirstParameters<typeof fsp.utimes>) {
        return await fsp.utimes(this.#value, ...args);
    }

    // Bun's watcher is iterable with `for await` but lacks `next()`/`return()`, so only `AsyncIterable` is promised.
    watch(options?: BufferEncoding | PathWatchOptions): AsyncIterable<fsp.FileChangeInfo<string>> {
        // Node.js rejects string options and the `buffer` encoding here, although `@types/node` accepts both.
        return fsp.watch(
            this.#value,
            (typeof options === 'string' ? { encoding: options } : options) as fsp.WatchOptionsWithStringEncoding,
        );
    }

    async writeFile(...args: DropFirstParameters<typeof fsp.writeFile>) {
        return await fsp.writeFile(this.#value, ...args);
    }
}

// Node.js treats `ENOTDIR` as a missing path under `throwIfNoEntry: false`.
function isMissingEntryError(error: unknown) {
    return error instanceof Error && 'code' in error && (error.code === 'ENOENT' || error.code === 'ENOTDIR');
}

// Bun still rejects `ENOTDIR` under `throwIfNoEntry: false`.
async function readStats(
    read: (path: string, opts?: fs.StatOptions) => Promise<fs.BigIntStats | fs.Stats>,
    path: string,
    opts?: fs.StatOptions,
) {
    try {
        return await read(path, opts);
    } catch (error) {
        if (opts?.throwIfNoEntry === false && isMissingEntryError(error)) return undefined;

        throw error;
    }
}

function toModeNumber(mode: fs.Mode) {
    return typeof mode === 'number' ? mode : Number.parseInt(mode, 8);
}

function toPathString(path: PathLike) {
    if (path instanceof Path) return path.value;
    if (path instanceof URL) return fileURLToPath(path);
    const text = path.toString();
    // `Path` stores text, so a non-UTF-8 buffer would silently point at a different file.
    if (Buffer.isBuffer(path) && !Buffer.from(text).equals(path)) {
        throw new TypeError('Path buffers must contain valid UTF-8');
    }

    return text;
}
