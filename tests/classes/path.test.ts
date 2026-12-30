import { Buffer } from 'node:buffer';
import { execFile } from 'node:child_process';
import type {
    BigIntStats,
    BigIntStatsFs,
    Dirent,
    GlobOptions,
    MakeDirectoryOptions,
    ObjectEncodingOptions,
    StatFsOptions,
    StatOptions,
    Stats,
    StatsFs,
} from 'node:fs';
import {
    mkdtemp,
    rm,
} from 'node:fs/promises';
import * as fsp from 'node:fs/promises';
import { tmpdir } from 'node:os';
import {
    join,
    parse,
    resolve,
    sep,
    toNamespacedPath,
} from 'node:path';
import { pathToFileURL } from 'node:url';
import {
    inspect,
    promisify,
} from 'node:util';

import {
    afterEach,
    beforeEach,
    describe,
    expectTypeOf,
    it,
    vi,
} from 'vitest';
import type { TestContext } from 'vitest';

import { Path } from '../../src/classes/path';

vi.mock('node:fs/promises', { spy: true });

async function collect<T>(iterator: AsyncIterable<T>) {
    const values: T[] = [];
    for await (const value of iterator) values.push(value);
    return values;
}

async function requireSymlinkPermission(directory: string, skip: TestContext['skip']) {
    if (process.platform !== 'win32') return;
    const probe = join(directory, 'permission-probe');
    try {
        await fsp.symlink(directory, probe, 'dir');
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code === 'EPERM') {
            skip(true, 'Windows symlink creation requires Developer Mode or elevated privileges');
        }

        throw error;
    }

    await fsp.unlink(probe);
}

describe('class Path', () => {
    describe('path operations', () => {
        it('should preserve path text through string coercion, serialization, and inspection', ({ expect }) => {
            const expected = join('/tmp', 'foo', 'bar.txt');
            const path = new Path('/tmp', 'foo', 'bar.txt');

            expect(path.value).toBe(expected);
            expect(path.toString()).toBe(expected);
            expect(String(path)).toBe(expected);
            expect(JSON.stringify(path)).toBe(JSON.stringify(expected));
            expect(inspect(path)).toBe(expected);
            expect(() => Number(path)).toThrow(TypeError);
        });

        it('should expose path components using the current platform semantics', ({ expect }) => {
            const path = new Path('/tmp', 'foo', 'bar.tar.gz');

            expect(path.basename('.gz')).toBe('bar.tar');
            expect(path.parent).toBeInstanceOf(Path);
            expect(path.parent.value).toBe(join('/tmp', 'foo'));
            expect(path.stem).toBe('bar.tar');
            expect(new Path('/tmp', '.env').stem).toBe('.env');
        });

        it('should return independent Path instances from path transformations', ({ expect }) => {
            const original = new Path('/tmp', 'foo');
            const child = original.join('bar.txt');

            expect(child).toBeInstanceOf(Path);
            expect(child).not.toBe(original);
            expect(child.value).toBe(join('/tmp', 'foo', 'bar.txt'));
            expect(original.relative(child).value).toBe('bar.txt');
            expect(Path.resolve('/a', '/b', 'c').value).toBe(resolve('/a/b/c'));
            expect(
                Path.format({
                    dir: join('/tmp', 'foo'),
                    ext: '.txt',
                    name: 'bar',
                }).value,
            ).toBe(join('/tmp', 'foo', 'bar.txt'));

            expect(original.value).toBe(join('/tmp', 'foo'));
        });

        describe('win32 semantics', () => {
            async function loadWindowsPath() {
                vi.resetModules();
                vi.doMock('node:path', async () => (await vi.importActual<typeof import('node:path')>('node:path')).win32);
                return (await import('../../src/classes/path')).Path;
            }

            afterEach(() => {
                vi.doUnmock('node:path');
                vi.resetModules();
            });

            it.for([
                {
                    expected: String.raw`\\?\C:\foo\bar`,
                    input: String.raw`C:\foo\bar`,
                },
                {
                    expected: String.raw`\\?\UNC\server\share\dir`,
                    input: String.raw`\\server\share\dir`,
                },
            ])('should preserve the Windows namespace prefix of $input', async (
                {
                    expected,
                    input,
                },
                { expect },
            ) => {
                const WindowsPath = await loadWindowsPath();
                const namespaced = new WindowsPath(input).toNamespacedPath();

                expect(namespaced).toBeInstanceOf(WindowsPath);
                expect(namespaced.value).toBe(expected);
                expect(namespaced.join('file.txt').value).toBe(`${expected}\\file.txt`);
            });

            it('should keep drive-relative paths drive-relative when replacing the final component', async ({ expect }) => {
                const WindowsPath = await loadWindowsPath();
                const path = new WindowsPath('C:foo.txt');

                expect(path.withExtension('.md').value).toBe('C:foo.md');
                expect(path.withName('bar.txt').value).toBe('C:bar.txt');
                expect(() => path.withName(String.raw`a\b`)).toThrow(TypeError);
                expect(() => path.withExtension(String.raw`.a\b`)).toThrow(TypeError);
            });

            it.for([
                'C:\\',
                '\\\\server\\share\\',
            ])('should reject replacing the final component of the root %j', async (input, { expect }) => {
                const WindowsPath = await loadWindowsPath();

                expect(() => new WindowsPath(input).withName('bar.txt')).toThrow(TypeError);
            });
        });

        it('should accept Path instances and file URLs as path inputs', ({ expect }) => {
            const base = new Path(resolve('/tmp'));
            const url = pathToFileURL(base.join('child').value);

            expect(new Path(base, new Path('child')).value).toBe(join(base.value, 'child'));
            expect(base.join(new Path('child'), 'file.txt').value).toBe(join(base.value, 'child', 'file.txt'));
            expect(new Path(url).value).toBe(base.join('child').value);
            expect(new Path(url, 'file.txt').value).toBe(base.join('child', 'file.txt').value);
            expect(new Path(url.href).value).toBe(join(url.href));
            expect(base.relative(url).value).toBe('child');
            expect(new Path(Buffer.from(base.value)).value).toBe(base.value);
            expect(() => new Path(Buffer.from([0xFF]))).toThrow(TypeError);
            expect(() => new Path(new URL('https://example.com/file'))).toThrow(TypeError);
        });

        it('should represent an empty or self-referential path as the current directory', ({ expect }) => {
            expect(new Path().value).toBe('.');
            expect(new Path('a').relative('a').value).toBe('.');
        });

        it('should replace the extension or final component', ({ expect }) => {
            const path = new Path('/tmp', 'foo', 'bar.tar.gz');

            expect(path.withExtension('.zst').value).toBe(join('/tmp', 'foo', 'bar.tar.zst'));
            expect(path.withExtension('').value).toBe(join('/tmp', 'foo', 'bar.tar'));
            expect(new Path('/tmp', '.env').withExtension('.local').value).toBe(join('/tmp', '.env.local'));
            expect(new Path('bar.txt').withExtension('.md').value).toBe('bar.md');
            expect(path.withName('baz.txt').value).toBe(join('/tmp', 'foo', 'baz.txt'));
            expect(new Path('bar.txt').withName('baz.txt').value).toBe('baz.txt');
            expect(new Path('/tmp', 'foo/').withExtension('.md').value).toBe(join('/tmp', 'foo.md'));
            expect(path.value).toBe(join('/tmp', 'foo', 'bar.tar.gz'));
        });

        it.for([
            'zst',
            '.',
            '.a/b',
        ])('should reject the invalid extension %j', (extension, { expect }) => {
            expect(() => new Path('/tmp', 'bar.txt').withExtension(extension)).toThrow(TypeError);
        });

        it.for([
            '',
            '.',
            '..',
            'a/b',
        ])('should reject the invalid name %j', (name, { expect }) => {
            expect(() => new Path('/tmp', 'bar.txt').withName(name)).toThrow(TypeError);
        });

        it.for([
            parse(resolve('/')).root,
            '.',
            '..',
        ])('should reject replacing the final component of %j', (input, { expect }) => {
            const path = new Path(input);

            expect(() => path.withName('bar.txt')).toThrow(TypeError);
            expect(() => path.withExtension('.txt')).toThrow(TypeError);
        });
    });

    describe('file system operations', () => {
        let tempDir: string;
        let tempPath: Path;

        beforeEach(async () => {
            tempDir = await mkdtemp(join(tmpdir(), 'kikiutils-path-'));
            tempPath = new Path(tempDir);
        });

        afterEach(async () => {
            vi.resetAllMocks();
            await rm(
                tempDir,
                {
                    force: true,
                    recursive: true,
                },
            );
        });

        it('should create distinct directories from the same Path and file URL prefix', async ({ expect }) => {
            const prefix = tempPath.join('暫存 #');
            const [first, second] = await Promise.all([
                Path.mkdtemp(prefix),
                Path.mkdtemp(pathToFileURL(prefix.value)),
            ]);

            expect(first.value).not.toBe(second.value);
            for (const directory of [
                first,
                second,
            ]) {
                expect(directory).toBeInstanceOf(Path);
                expect(directory.parent.value).toBe(tempPath.value);
                expect(directory.basename()).toMatch(/^暫存 #.+$/u);
                expect((await fsp.stat(directory.value)).isDirectory()).toBe(true);
            }
        });

        it('should create the directory inside the normalized prefix when it ends with a separator', async ({ expect }) => {
            const parent = tempPath.join('parent');
            await parent.mkdir();

            const directory = await Path.mkdtemp(`${parent.value}${sep}missing${sep}..${sep}`);

            expect(directory.parent.value).toBe(parent.value);
            expect((await fsp.stat(directory.value)).isDirectory()).toBe(true);
        });

        it('should return a relative directory in the current working directory for an empty prefix', async ({ expect }) => {
            const pathModule = new URL('../../src/classes/path.ts', import.meta.url).href;
            const { stdout } = await promisify(execFile)(
                process.execPath,
                [
                    '--input-type=module',
                    '-e',
                    `import { Path } from ${JSON.stringify(pathModule)};
                    process.stdout.write((await Path.mkdtemp('')).value);`,
                ],
                { cwd: tempDir },
            );

            expect(await fsp.readdir(tempDir)).toEqual([stdout]);
            expect((await fsp.stat(join(tempDir, stdout))).isDirectory()).toBe(true);
        });

        it('should remove a tree and ignore a missing path', async ({ expect }) => {
            const directory = tempPath.join('tree');
            await directory.join('nested').mkdir({ recursive: true });
            await directory.join('nested', 'child.txt').writeFile('');

            await directory.remove();
            await directory.remove();

            await expect(directory.exists()).resolves.toBe(false);
        });

        it('should remove a temporary directory at scope exit unless it was moved away', async ({ expect }) => {
            let created: Path;
            {
                await using directory = await Path.mkdtempDisposable(tempPath.join('scoped-'));
                created = directory;
                await directory.join('nested', 'child.txt').makeDirectory(0o755);
            }

            await expect(created.exists()).resolves.toBe(false);

            const moved = tempPath.join('moved');
            {
                await using directory = await Path.mkdtempDisposable(tempPath.join('scoped-'));
                await directory.rename(moved);
            }

            await expect(moved.isDirectory()).resolves.toBe(true);
        });

        it('should read a file only when it exists', async ({ expect }) => {
            const file = tempPath.join('file.txt');
            const missing = await file.readFileIfExists('utf8');

            expectTypeOf(missing).toEqualTypeOf<string | undefined>();
            expect(missing).toBeUndefined();

            await file.writeFile('hello');
            await expect(file.join('child').readFileIfExists()).resolves.toBeUndefined();
            const buffer = await file.readFileIfExists();

            expectTypeOf(buffer).toEqualTypeOf<Buffer | undefined>();
            expect(buffer?.toString()).toBe('hello');
            await expect(file.readFileIfExists({ encoding: 'utf8' })).resolves.toBe('hello');
            await expect(tempPath.readFileIfExists()).rejects.toMatchObject({ code: 'EISDIR' });
        });

        it('should infer the readFile result from the encoding', async ({ expect }) => {
            const file = tempPath.join('file.txt');
            await file.writeFile('hello world');

            const text = await file.readFile('utf8');

            expectTypeOf(text).toEqualTypeOf<string>();
            expect(text).toBe('hello world');

            const buffer = await file.readFile();

            expectTypeOf(buffer).toEqualTypeOf<Buffer>();
            expect(buffer.toString()).toBe('hello world');

            const options: ObjectEncodingOptions = { encoding: 'hex' };
            const encoded = await file.readFile(options);
            const optional = await file.readFileIfExists(options);

            expectTypeOf(encoded).toEqualTypeOf<Buffer | string>();
            expectTypeOf(optional).toEqualTypeOf<Buffer | string | undefined>();
            expect(encoded).toBe('68656c6c6f20776f726c64');
            expect(optional).toBe(encoded);
        });

        it('should keep a hard link to a file URL after the original name is removed', async ({ expect }) => {
            const target = tempPath.join('original #1.txt');
            const link = tempPath.join('link.txt');
            await target.writeFile('original');
            await link.hardLinkTo(pathToFileURL(target.value));
            await target.writeFile('updated');
            await target.unlink();

            await expect(link.readFile('utf8')).resolves.toBe('updated');
        });

        it('should accept Path and file URL destinations without changing the source Path', async ({ expect }) => {
            const file = tempPath.join('file.txt');
            const copy = tempPath.join('copy.txt');
            const renamed = tempPath.join('renamed #檔案.txt');
            await file.writeFile('hello');

            await file.copyFile(copy);
            await copy.rename(pathToFileURL(renamed.value));

            await expect(file.readFile('utf8')).resolves.toBe('hello');
            await expect(renamed.readFile('utf8')).resolves.toBe('hello');
            await expect(copy.exists()).resolves.toBe(false);
            expect(copy.value).toBe(tempPath.join('copy.txt').value);
        });

        it('should create absolute and relative symlinks at the stored path', async ({ expect, skip }) => {
            await requireSymlinkPermission(tempDir, skip);
            const directory = tempPath.join('directory');
            const absoluteLink = tempPath.join('absolute-link');
            const relativeLink = directory.join('relative-link');
            const target = tempPath.join('target.txt');
            await directory.mkdir();
            await target.writeFile('hello');

            await absoluteLink.symlinkTo(target);
            await relativeLink.symlinkTo(join('..', 'target.txt'));

            await expect(absoluteLink.readlink()).resolves.toBe(target.value);
            await expect(absoluteLink.realpath()).resolves.toBe(await target.realpath());
            await expect(absoluteLink.readFile('utf8')).resolves.toBe('hello');
            await expect(relativeLink.readlink()).resolves.toBe(join('..', 'target.txt'));
            await expect(relativeLink.readFile('utf8')).resolves.toBe('hello');
        });

        it('should forward the readlink encoding', async ({ expect, skip }) => {
            await requireSymlinkPermission(tempDir, skip);
            const link = tempPath.join('link');
            await link.symlinkTo(tempPath.join('target'));

            const text = await link.readlink();

            expectTypeOf(text).toEqualTypeOf<string>();

            const buffer = await link.readlink('buffer');

            expectTypeOf(buffer).toEqualTypeOf<Buffer>();
            expect(buffer.toString()).toBe(text);

            expectTypeOf(async (encoding: 'buffer' | BufferEncoding) => await link.readlink(encoding)).returns.resolves.toEqualTypeOf<Buffer | string>();
        });

        it('should forward the realpath encoding', async ({ expect }) => {
            const realpath = await tempPath.realpath({ encoding: 'buffer' });
            const resolvedPath = await tempPath.realpath('utf8');

            expectTypeOf(async (encoding: 'buffer' | BufferEncoding) => await tempPath.realpath(encoding)).returns.resolves.toEqualTypeOf<Buffer | string>();
            expectTypeOf(resolvedPath).toEqualTypeOf<string>();
            expectTypeOf(realpath).toEqualTypeOf<Buffer>();
            expect(realpath.toString()).toBe(resolvedPath);
        });

        it('should distinguish files, directories, and missing paths', async ({ expect }) => {
            const file = tempPath.join('file.txt');
            const missing = tempPath.join('missing');
            await file.writeFile('hello');

            await expect(tempPath.exists()).resolves.toBe(true);
            await expect(tempPath.isDirectory()).resolves.toBe(true);
            await expect(tempPath.isFile()).resolves.toBe(false);
            await expect(file.exists()).resolves.toBe(true);
            await expect(file.isDirectory()).resolves.toBe(false);
            await expect(file.isFile()).resolves.toBe(true);
            await expect(file.isSymbolicLink()).resolves.toBe(false);
            await expect(missing.exists()).resolves.toBe(false);
            await expect(missing.isDirectory()).resolves.toBe(false);
            await expect(missing.isFile()).resolves.toBe(false);
            await expect(missing.isSymbolicLink()).resolves.toBe(false);
        });

        it('should check the target for file and directory types and the entry for symlinks', async ({ expect, skip }) => {
            await requireSymlinkPermission(tempDir, skip);
            const file = tempPath.join('file.txt');
            const fileLink = tempPath.join('file-link');
            const directoryLink = tempPath.join('directory-link');
            const brokenLink = tempPath.join('broken-link');
            await file.writeFile('hello');
            await fileLink.symlinkTo(file);
            await directoryLink.symlinkTo(tempPath);
            await brokenLink.symlinkTo(tempPath.join('missing'));

            await expect(fileLink.isFile()).resolves.toBe(true);
            await expect(fileLink.isSymbolicLink()).resolves.toBe(true);
            await expect(directoryLink.isDirectory()).resolves.toBe(true);
            await expect(directoryLink.isSymbolicLink()).resolves.toBe(true);
            await expect(brokenLink.exists()).resolves.toBe(false);
            await expect(brokenLink.isSymbolicLink()).resolves.toBe(true);
        });

        it('should treat a child of a regular file as missing', async ({ expect }) => {
            const file = tempPath.join('file.txt');
            await file.writeFile('hello');
            const child = file.join('child');

            await expect(child.exists()).resolves.toBe(false);
            await expect(child.isFile()).resolves.toBe(false);
            await expect(child.isSymbolicLink()).resolves.toBe(false);
            await expect(child.stat({ throwIfNoEntry: false })).resolves.toBeUndefined();
        });

        it.for([
            'ENOENT',
            'ENOTDIR',
        ])('should suppress %s from runtimes that reject a missing stat despite throwIfNoEntry', async (code, { expect }) => {
            const error = Object.assign(new Error('Missing path'), { code });
            vi.mocked(fsp.stat).mockRejectedValue(error);
            vi.mocked(fsp.lstat).mockRejectedValue(error);

            await expect(tempPath.stat({ throwIfNoEntry: false })).resolves.toBeUndefined();
            await expect(tempPath.lstat({ throwIfNoEntry: false })).resolves.toBeUndefined();
            await expect(tempPath.stat()).rejects.toBe(error);
            await expect(tempPath.lstat()).rejects.toBe(error);
        });

        it.skipIf(process.platform === 'win32')(
            'should report a symlink cycle as ELOOP',
            async ({ expect }) => {
                const link = tempPath.join('cycle');
                await link.symlinkTo(link);

                await expect(link.exists()).rejects.toMatchObject({ code: 'ELOOP' });
                await expect(link.isSymbolicLink()).resolves.toBe(true);
            },
        );

        describe.skipIf(process.platform === 'win32')(
            'permission-preserving writes',
            () => {
                let previousUmask: number;

                beforeEach(() => {
                    previousUmask = process.umask(0o077);
                });

                afterEach(() => {
                    process.umask(previousUmask);
                });

                const modeOf = async (path: Path) => (await path.stat()).mode & 0o7777;

                it('should set the mode on every created directory and leave existing ones untouched', async ({ expect }) => {
                    const existing = tempPath.join('existing');
                    await fsp.mkdir(existing.value, { mode: 0o700 });
                    const leaf = existing.join('a', 'b');

                    await leaf.makeDirectory(0o755);
                    await leaf.makeDirectory(0o711);

                    expect(await modeOf(existing)).toBe(0o700);
                    expect(await modeOf(existing.join('a'))).toBe(0o755);
                    expect(await modeOf(leaf)).toBe(0o755);
                });

                it('should set every new directory mode even when it denies the owner traversal', async ({ expect }) => {
                    const parent = tempPath.join('a');
                    const leaf = parent.join('b');

                    try {
                        await leaf.makeDirectory(0o400);
                        expect(await modeOf(parent)).toBe(0o400);
                    } finally {
                        await parent.chmod(0o700);
                    }

                    expect(await modeOf(leaf)).toBe(0o400);
                });

                it('should replace a symlink itself with a file using the target mode', async ({ expect }) => {
                    const target = tempPath.join('target.txt');
                    const link = tempPath.join('link.txt');
                    await target.writeFile('target');
                    await target.chmod(0o640);
                    await link.symlinkTo(target);

                    await link.replaceFile('replaced');

                    await expect(link.isSymbolicLink()).resolves.toBe(false);
                    expect(await modeOf(link)).toBe(0o640);
                    await expect(target.readFile('utf8')).resolves.toBe('target');
                });

                it('should replace a file with the given, existing, or default mode and leave no temporary file', async ({ expect }) => {
                    const file = tempPath.join('file.txt');

                    await file.replaceFile('new');
                    expect(await modeOf(file)).toBe(0o600);

                    await file.replaceFile('explicit', 0o644);
                    expect(await modeOf(file)).toBe(0o644);

                    await file.replaceFile('kept');
                    await expect(file.readFile('utf8')).resolves.toBe('kept');
                    expect(await modeOf(file)).toBe(0o644);
                    expect(await tempPath.readdir()).toEqual(['file.txt']);
                });

                it('should apply createMode only without a target to inherit the mode from', async ({ expect }) => {
                    const file = tempPath.join('file.txt');

                    await file.replaceFile('new', { createMode: 0o666 });
                    expect(await modeOf(file)).toBe(0o666);

                    await file.chmod(0o640);
                    await file.replaceFile('kept', { createMode: 0o666 });
                    await expect(file.readFile('utf8')).resolves.toBe('kept');
                    expect(await modeOf(file)).toBe(0o640);

                    await file.remove();
                    await file.replaceFile(
                        'explicit',
                        {
                            createMode: 0o666,
                            mode: 0o644,
                        },
                    );

                    expect(await modeOf(file)).toBe(0o644);
                });

                it('should skip the write only when the content, mode, and owner already match', async ({ expect }) => {
                    const file = tempPath.join('file.txt');
                    await expect(file.replaceFile('same', 0o644)).resolves.toBe(true);
                    const past = new Date('2000-01-01T00:00:00Z');
                    await file.utimes(past, past);

                    await expect(file.replaceFile('same')).resolves.toBe(false);
                    await expect(file.replaceFile(Buffer.from('xsamex').subarray(1, 5), '644')).resolves.toBe(false);
                    await expect(file.replaceFile('same', { uid: process.getuid!() })).resolves.toBe(false);
                    expect((await file.stat()).mtime).toEqual(past);

                    await expect(file.replaceFile('same', 0o600)).resolves.toBe(true);
                    expect(await modeOf(file)).toBe(0o600);
                    await expect(file.replaceFile('diff')).resolves.toBe(true);
                    await expect(file.readFile('utf8')).resolves.toBe('diff');
                });

                it.skipIf(process.geteuid?.() === 0)(
                    'should replace an unreadable file with the same size and mode',
                    async ({ expect }) => {
                        const file = tempPath.join('file.txt');
                        await file.replaceFile('same', 0o200);

                        await expect(file.replaceFile('same')).resolves.toBe(true);
                        expect(await modeOf(file)).toBe(0o200);
                    },
                );

                it('should keep the setuid bit when the owner is set or kept', async ({ expect }) => {
                    const file = tempPath.join('setuid');
                    const owner = {
                        gid: process.getgid!(),
                        uid: process.getuid!(),
                    };

                    await file.replaceFile(
                        'explicit',
                        {
                            ...owner,
                            mode: 0o4755,
                        },
                    );

                    expect(await modeOf(file)).toBe(0o4755);

                    // As root, an edit keeps the owner, which is set before the mode.
                    const geteuid = vi.spyOn(process, 'geteuid').mockReturnValue(0);
                    try {
                        await file.replaceFile('edited');
                    } finally {
                        geteuid.mockRestore();
                    }

                    await expect(file.readFile('utf8')).resolves.toBe('edited');
                    expect(await modeOf(file)).toBe(0o4755);
                });

                it('should remove the temporary file when the replacement fails', async ({ expect }) => {
                    const directory = tempPath.join('directory');
                    await directory.mkdir();
                    await directory.join('child').writeFile('');

                    await expect(directory.replaceFile('data', 0o644)).rejects.toMatchObject({ code: 'EISDIR' });
                    expect(await tempPath.readdir()).toEqual(['directory']);
                });

                it('should replace an existing symlink', async ({ expect }) => {
                    const link = tempPath.join('link');
                    await link.replaceSymlink('first');
                    await link.replaceSymlink('second');

                    await expect(link.readlink()).resolves.toBe('second');
                    expect(await tempPath.readdir()).toEqual(['link']);
                });
            },
        );

        it('should reject existence checks for errors other than missing paths', async ({ expect }) => {
            const error = Object.assign(new Error('Permission denied'), { code: 'EACCES' });
            vi.mocked(fsp.stat).mockRejectedValue(error);
            vi.mocked(fsp.lstat).mockRejectedValue(error);

            await expect(tempPath.exists()).rejects.toBe(error);
            await expect(tempPath.isDirectory()).rejects.toBe(error);
            await expect(tempPath.isFile()).rejects.toBe(error);
            await expect(tempPath.isSymbolicLink()).rejects.toBe(error);
        });

        it('should encode watch filenames with the requested string encoding', async ({ expect, skip }) => {
            const file = tempPath.join('file.txt');
            await file.writeFile('hello');
            const watcher = file.watch('hex');

            expectTypeOf(watcher).toEqualTypeOf<AsyncIterable<fsp.FileChangeInfo<string>>>();
            const iterator = watcher[Symbol.asyncIterator]();
            const next = iterator.next();
            await file.appendFile(' world');
            const result = await next;
            const filename = result.done ? undefined : result.value.filename;
            await iterator.return?.();

            skip(filename === null, 'The file system did not report a filename');
            expect(filename).toBe('66696c652e747874');
        });

        it('should glob relative to the stored path and infer entry types', async ({ expect }) => {
            await tempPath.join('nested').mkdir();
            await tempPath.join('root.txt').writeFile('');
            await tempPath.join('nested', 'child.txt').writeFile('');
            await tempPath.join('nested', 'skip.md').writeFile('');

            const paths = tempPath.glob('**/*.txt');

            expectTypeOf((options: GlobOptions) => tempPath.glob('*.txt', options)).returns.toEqualTypeOf<NodeJS.AsyncIterator<Dirent | string>>();
            expectTypeOf(paths).toEqualTypeOf<NodeJS.AsyncIterator<string>>();
            expect((await collect(paths)).sort()).toEqual([
                join('nested', 'child.txt'),
                'root.txt',
            ]);

            const entries = tempPath.glob('*.txt', { withFileTypes: true });

            expectTypeOf(entries).toEqualTypeOf<NodeJS.AsyncIterator<Dirent>>();
            expect((await collect(entries)).map((entry) => entry.name)).toEqual(['root.txt']);
        });

        it('should infer and return entries for each readdir option', async ({ expect }) => {
            await tempPath.join('entry.txt').writeFile('hello');

            const names = await tempPath.readdir('utf8');

            expectTypeOf(names).toEqualTypeOf<string[]>();
            expect(names).toEqual(['entry.txt']);

            const options: { withFileTypes: boolean } = { withFileTypes: false };
            const entriesWithRuntimeOptions = tempPath.readdir(options);

            expectTypeOf(entriesWithRuntimeOptions).toEqualTypeOf<
                Promise<Array<Dirent<Buffer>> | Buffer[] | Dirent[] | string[]>
            >();

            await expect(entriesWithRuntimeOptions).resolves.toEqual(names);

            const buffers = await tempPath.readdir('buffer');

            expectTypeOf(buffers).toEqualTypeOf<Buffer[]>();
            expect(buffers.map((entry) => entry.toString())).toEqual(['entry.txt']);

            const entries = await tempPath.readdir({ withFileTypes: true });

            expectTypeOf(entries).toEqualTypeOf<Dirent[]>();
            expect(entries.map((entry) => entry.name)).toEqual(['entry.txt']);

            const bufferEntries = await tempPath.readdir({
                encoding: 'buffer',
                withFileTypes: true,
            });

            expectTypeOf(bufferEntries).toEqualTypeOf<Array<Dirent<Buffer>>>();
            expect(bufferEntries.map((entry) => entry.name.toString())).toEqual(['entry.txt']);
        });

        it('should infer mkdir results for recursive and nonrecursive modes', async ({ expect }) => {
            const plain = await tempPath.join('plain').mkdir();

            expectTypeOf(plain).toEqualTypeOf<void>();
            expect(plain).toBeUndefined();

            const directory = tempPath.join('recursive');
            const created = await directory.mkdir({ recursive: true });

            expectTypeOf(async (options: MakeDirectoryOptions) => await directory.mkdir(options)).returns.resolves.toEqualTypeOf<string | undefined>();
            expectTypeOf(created).toEqualTypeOf<string | undefined>();
            expect(toNamespacedPath(created!)).toBe(toNamespacedPath(directory.value));
            await expect(directory.mkdir({ recursive: true })).resolves.toBeUndefined();
        });

        it('should infer stat and lstat metadata types for each option', async ({ expect }) => {
            const stats = await tempPath.stat();

            expectTypeOf(stats).toEqualTypeOf<Stats>();
            expect(stats.isDirectory()).toBe(true);

            const bigintStats = await tempPath.stat({ bigint: true });

            expectTypeOf(bigintStats).toEqualTypeOf<BigIntStats>();
            expect(typeof bigintStats.size).toBe('bigint');

            const throwingOptions: StatOptions & { throwIfNoEntry: true } = { throwIfNoEntry: true };
            const throwingStats = await tempPath.stat(throwingOptions);

            expectTypeOf(throwingStats).toEqualTypeOf<BigIntStats | Stats>();
            expect(throwingStats.isDirectory()).toBe(true);

            const optionalStats = await tempPath.stat({ throwIfNoEntry: false });

            expectTypeOf(optionalStats).toEqualTypeOf<Stats | undefined>();
            expect(optionalStats?.isDirectory()).toBe(true);

            const optionalBigintStats = await tempPath.stat({
                bigint: true,
                throwIfNoEntry: false,
            });

            expectTypeOf(optionalBigintStats).toEqualTypeOf<BigIntStats | undefined>();
            expect(typeof optionalBigintStats?.size).toBe('bigint');

            const options: StatOptions = { throwIfNoEntry: false };
            const metadata = await tempPath.stat(options);

            expectTypeOf(metadata).toEqualTypeOf<BigIntStats | Stats | undefined>();
            expect(metadata?.isDirectory()).toBe(true);

            const lstats = await tempPath.lstat();

            expectTypeOf(lstats).toEqualTypeOf<Stats>();
            expect(lstats.isDirectory()).toBe(true);

            const optionalLstats = await tempPath.lstat({ throwIfNoEntry: false });

            expectTypeOf(optionalLstats).toEqualTypeOf<Stats | undefined>();
            expect(optionalLstats?.isDirectory()).toBe(true);

            expectTypeOf(async () => await tempPath.lstat({ bigint: true })).returns.toEqualTypeOf<Promise<BigIntStats>>();
            expectTypeOf(async () => await tempPath.lstat({
                bigint: true,
                throwIfNoEntry: false,
            })).returns.toEqualTypeOf<Promise<BigIntStats | undefined>>();

            expectTypeOf(async () => await tempPath.lstat(throwingOptions)).returns.toEqualTypeOf<Promise<BigIntStats | Stats>>();
            expectTypeOf(async () => await tempPath.lstat(options)).returns.toEqualTypeOf<Promise<BigIntStats | Stats | undefined>>();
        });

        it('should infer statfs counters from the bigint option', () => {
            expectTypeOf(async () => await tempPath.statfs()).returns.toEqualTypeOf<Promise<StatsFs>>();
            expectTypeOf(async () => await tempPath.statfs({ bigint: true })).returns.toEqualTypeOf<Promise<BigIntStatsFs>>();
            expectTypeOf(async (options: StatFsOptions) => await tempPath.statfs(options)).returns.toEqualTypeOf<Promise<BigIntStatsFs | StatsFs>>();
        });
    });
});
