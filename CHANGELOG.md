# Changelog

## v26.1.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v26.0.0...v26.1.0)

### 🚀 Enhancements

- **path:** Add `createMode` option to `replaceFile()` ([45d3913](https://github.com/kikiutils/node-shared/commit/45d3913))

### 🏡 Chore

- Upgrade deps ([5522562](https://github.com/kikiutils/node-shared/commit/5522562))
- Upgrade deps ([1e8e22e](https://github.com/kikiutils/node-shared/commit/1e8e22e))
- Lint code ([6d342fc](https://github.com/kikiutils/node-shared/commit/6d342fc))

### ❤️ Contributors

- Kiki-kanri

## v26.0.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v25.2.0...v26.0.0)

### 🚀 Enhancements

- **clipboard:** Fall back to execCommand when writeText rejects ([60942b5](https://github.com/kikiutils/node-shared/commit/60942b5))

### 🩹 Fixes

- **deps:** Install date-fns as a regular dependency ([253c015](https://github.com/kikiutils/node-shared/commit/253c015))

### 💅 Refactors

- **storages:** ⚠️  Read and delete with Bun's binary GETDEL ([d999f56](https://github.com/kikiutils/node-shared/commit/d999f56))

### 🏡 Chore

- Upgrade deps ([4fbb808](https://github.com/kikiutils/node-shared/commit/4fbb808))

#### ⚠️ Breaking Changes

- **storages:** ⚠️  Read and delete with Bun's binary GETDEL ([d999f56](https://github.com/kikiutils/node-shared/commit/d999f56))

### ❤️ Contributors

- Kiki-kanri

## v25.2.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v25.1.2...v25.2.0)

### 🚀 Enhancements

- **logger:** Rotate node file output by default ([1693642](https://github.com/kikiutils/node-shared/commit/1693642))

### ❤️ Contributors

- Kiki-kanri

## v25.1.2

[compare changes](https://github.com/kikiutils/node-shared/compare/v25.1.1...v25.1.2)

### 📖 Documentation

- **readme:** Trim to install, peers and runtime constraints ([a277450](https://github.com/kikiutils/node-shared/commit/a277450))

### 📦 Build

- **tsdown:** Use a glob entry so every src file becomes a subpath export ([49bedc5](https://github.com/kikiutils/node-shared/commit/49bedc5))

### 🏡 Chore

- **package:** Prefill author ([3cf91e7](https://github.com/kikiutils/node-shared/commit/3cf91e7))
- Upgrade deps ([660a3a9](https://github.com/kikiutils/node-shared/commit/660a3a9))
- Upgrade deps ([0169da4](https://github.com/kikiutils/node-shared/commit/0169da4))

### ❤️ Contributors

- Kiki-kanri

## v25.1.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v25.1.0...v25.1.1)

### 🩹 Fixes

- **path:** Apply makeDirectory modes deepest-first so restrictive modes cannot block descendants ([2c537b2](https://github.com/kikiutils/node-shared/commit/2c537b2))
- **generate-package-exports:** Verify exports when TMPDIR is a symlink ([b796967](https://github.com/kikiutils/node-shared/commit/b796967))
- **upgrade-dependencies:** Match the -c flag with " $* " ([99deb48](https://github.com/kikiutils/node-shared/commit/99deb48))
- **lru:** Let an explicit TTL replace an existing entry's TTL when the cache sets noUpdateTTL ([8119dfa](https://github.com/kikiutils/node-shared/commit/8119dfa))

### 🏡 Chore

- Upgrade deps ([c976ba0](https://github.com/kikiutils/node-shared/commit/c976ba0))
- Upgrade deps ([755f6ab](https://github.com/kikiutils/node-shared/commit/755f6ab))
- Upgrade deps ([91f2b7d](https://github.com/kikiutils/node-shared/commit/91f2b7d))

### ❤️ Contributors

- Kiki-kanri

## v25.1.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v25.0.1...v25.1.0)

### 🚀 Enhancements

- **path:** Add lchown, lutimes, hardLinkTo, statfs, openAsBlob, and matchesGlob ([1999b4e](https://github.com/kikiutils/node-shared/commit/1999b4e))

### ❤️ Contributors

- Kiki-kanri

## v25.0.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v25.0.0...v25.0.1)

### 🩹 Fixes

- **clipboard:** Fall back to execCommand for strings when the Clipboard API is unavailable ([a058b91](https://github.com/kikiutils/node-shared/commit/a058b91))

### 🏡 Chore

- Upgrade deps ([8e4b016](https://github.com/kikiutils/node-shared/commit/8e4b016))

### ❤️ Contributors

- Kiki-kanri

## v25.0.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v24.6.0...v25.0.0)

### 🩹 Fixes

- **env:** ⚠️  Reject empty values in getRequiredEnv ([b75c944](https://github.com/kikiutils/node-shared/commit/b75c944))

### 🏡 Chore

- Upgrade deps ([2ed6327](https://github.com/kikiutils/node-shared/commit/2ed6327))

#### ⚠️ Breaking Changes

- **env:** ⚠️  Reject empty values in getRequiredEnv ([b75c944](https://github.com/kikiutils/node-shared/commit/b75c944))

### ❤️ Contributors

- Kiki-kanri

## v24.6.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v24.5.0...v24.6.0)

### 🚀 Enhancements

- **clipboard:** Accept Promise<string> in copyTextToClipboard ([fc3650d](https://github.com/kikiutils/node-shared/commit/fc3650d))
- **crypto-hash:** Add sha1, sha224, sha384 and sha512 helpers ([528f001](https://github.com/kikiutils/node-shared/commit/528f001))

### 🏡 Chore

- Upgrade deps ([e02c5cc](https://github.com/kikiutils/node-shared/commit/e02c5cc))

### ❤️ Contributors

- Kiki-kanri

## v24.5.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v24.4.0...v24.5.0)

### 🚀 Enhancements

- **path:** Skip unchanged writes in replaceFile ([164f1bc](https://github.com/kikiutils/node-shared/commit/164f1bc))
- **datetime:** Add exclusiveEnd to getDateRangeFromDate ([a938b23](https://github.com/kikiutils/node-shared/commit/a938b23))

### ❤️ Contributors

- Kiki-kanri

## v24.4.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v24.3.0...v24.4.0)

### 🚀 Enhancements

- **path:** Let replaceFile set the owner and keep it on root edits ([a2315cc](https://github.com/kikiutils/node-shared/commit/a2315cc))

### 🏡 Chore

- **scripts:** Unify the shell script header ([8d787db](https://github.com/kikiutils/node-shared/commit/8d787db))
- **pnpm:** Disable workspace skills ([338b8c9](https://github.com/kikiutils/node-shared/commit/338b8c9))
- Upgrade deps ([01ff56e](https://github.com/kikiutils/node-shared/commit/01ff56e))

### ❤️ Contributors

- Kiki-kanri

## v24.3.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v24.2.1...v24.3.0)

### 🚀 Enhancements

- **path:** Add remove for recursive forced removal ([b1546bd](https://github.com/kikiutils/node-shared/commit/b1546bd))

### 📖 Documentation

- **path:** Note that a parent's default ACL also masks the creation mode ([26db566](https://github.com/kikiutils/node-shared/commit/26db566))

### 🏡 Chore

- Upgrade deps ([e5a6df2](https://github.com/kikiutils/node-shared/commit/e5a6df2))

### ❤️ Contributors

- Kiki-kanri

## v24.2.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v24.2.0...v24.2.1)

### 🩹 Fixes

- **path:** Resolve makeDirectory levels against namespaced paths on Windows ([ff8e7b2](https://github.com/kikiutils/node-shared/commit/ff8e7b2))

### ❤️ Contributors

- Kiki-kanri

## v24.2.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v24.1.0...v24.2.0)

### 🚀 Enhancements

- **path:** Add disposable temporary directories and readFileIfExists ([db36e19](https://github.com/kikiutils/node-shared/commit/db36e19))

### 🏡 Chore

- Upgrade deps ([5d878c7](https://github.com/kikiutils/node-shared/commit/5d878c7))

### ❤️ Contributors

- Kiki-kanri

## v24.1.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v24.0.2...v24.1.0)

### 🚀 Enhancements

- Add Path.mkdtemp ([2a385b3](https://github.com/kikiutils/node-shared/commit/2a385b3))
- **path:** Add atomic file and symlink replacement and mode-preserving recursive mkdir ([98e8ced](https://github.com/kikiutils/node-shared/commit/98e8ced))

### 💅 Refactors

- Tidy up `scripts/generate-package-exports.ts` ([81691a0](https://github.com/kikiutils/node-shared/commit/81691a0))
- Simplify package export subpath handling ([3da4956](https://github.com/kikiutils/node-shared/commit/3da4956))

### 📖 Documentation

- **path:** Note that replaceFile gives the new file to the writing process ([a6a3c7a](https://github.com/kikiutils/node-shared/commit/a6a3c7a))

### 🏡 Chore

- Update vitest config ([b3dbdb3](https://github.com/kikiutils/node-shared/commit/b3dbdb3))
- Remove eslint `--concurrency=auto` args ([ca971d9](https://github.com/kikiutils/node-shared/commit/ca971d9))
- Update vscode settings ([aec3565](https://github.com/kikiutils/node-shared/commit/aec3565))
- Update editorconfig ([0e1168c](https://github.com/kikiutils/node-shared/commit/0e1168c))
- Update fam script ([205d65b](https://github.com/kikiutils/node-shared/commit/205d65b))
- Update `generate-package-exports.ts` ([4aed860](https://github.com/kikiutils/node-shared/commit/4aed860))
- Upgrade deps ([16af64a](https://github.com/kikiutils/node-shared/commit/16af64a))
- Upgrade deps ([e2e8091](https://github.com/kikiutils/node-shared/commit/e2e8091))

### 🎨 Styles

- Join wrapped comments onto single lines ([4ec0bf9](https://github.com/kikiutils/node-shared/commit/4ec0bf9))

### ❤️ Contributors

- Kiki-kanri

## v24.0.2

[compare changes](https://github.com/kikiutils/node-shared/compare/v24.0.1...v24.0.2)

### 🔥 Performance

- **string:** Check fragment boundaries when joining CJK text ([5befedc](https://github.com/kikiutils/node-shared/commit/5befedc))
- **math:** Reuse rounded decimal values during cloning and formatting ([045872f](https://github.com/kikiutils/node-shared/commit/045872f))
- **logger:** Reduce overhead in level checks and Node output ([5dba62d](https://github.com/kikiutils/node-shared/commit/5dba62d))
- **path:** Skip the intermediate array for single-path construction ([15e3c74](https://github.com/kikiutils/node-shared/commit/15e3c74))

### 🩹 Fixes

- **math:** Preserve significant digits when rounding percentages ([1a6f5f7](https://github.com/kikiutils/node-shared/commit/1a6f5f7))
- **buffer:** Handle cross-realm binary inputs in conversion and MIME detection ([8df5f62](https://github.com/kikiutils/node-shared/commit/8df5f62))
- **string:** Recognize CJK surrogate pairs split across fragments ([3f045be](https://github.com/kikiutils/node-shared/commit/3f045be))
- **enum:** Match reverse mappings by their canonical numeric key ([a3397bd](https://github.com/kikiutils/node-shared/commit/a3397bd))
- **env:** Require an own property for environment lookups ([566153c](https://github.com/kikiutils/node-shared/commit/566153c))
- **time:** Recognize NaN abort reasons when cancelling a delay ([80784d5](https://github.com/kikiutils/node-shared/commit/80784d5))

### 💅 Refactors

- **datetime:** Share date range calculations by calendar unit ([1e2ba66](https://github.com/kikiutils/node-shared/commit/1e2ba66))
- **build:** Skip placeholder files when verifying package exports ([f3e0c3e](https://github.com/kikiutils/node-shared/commit/f3e0c3e))

### 📖 Documentation

- Clarify runtime requirements and package export resolution ([84c14cd](https://github.com/kikiutils/node-shared/commit/84c14cd))

### 🏡 Chore

- Upgrade deps ([74f7ed6](https://github.com/kikiutils/node-shared/commit/74f7ed6))
- Upgrade deps ([f9e5af1](https://github.com/kikiutils/node-shared/commit/f9e5af1))

### ✅ Tests

- **logger:** Verify local-day rotation and pending stream writes ([eb3140e](https://github.com/kikiutils/node-shared/commit/eb3140e))
- **storage:** Verify atomic Redis reads and LRU expiry behavior ([24e7d9e](https://github.com/kikiutils/node-shared/commit/24e7d9e))
- **path:** Cover symlink errors and await filesystem operations ([63b1c8a](https://github.com/kikiutils/node-shared/commit/63b1c8a))
- **web:** Cover clipboard failures, redirects and scroll restoration ([79bb14e](https://github.com/kikiutils/node-shared/commit/79bb14e))

### ❤️ Contributors

- Kiki-kanri

## v24.0.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v24.0.0...v24.0.1)

### 🩹 Fixes

- Type parsed JSON and exports callback without any in scripts ([eb7fc35](https://github.com/kikiutils/node-shared/commit/eb7fc35))
- Read the current time through the global Date in EnhancedDate ([d3c9436](https://github.com/kikiutils/node-shared/commit/d3c9436))

### 📖 Documentation

- Drop codecov token from README badge template ([09df1e6](https://github.com/kikiutils/node-shared/commit/09df1e6))

### 🏡 Chore

- Forbid devDependency imports in published files ([8a236af](https://github.com/kikiutils/node-shared/commit/8a236af))
- Upgrade deps ([e8b961c](https://github.com/kikiutils/node-shared/commit/e8b961c))
- **lint:** Align date helpers and tests with ESLint rules ([308159e](https://github.com/kikiutils/node-shared/commit/308159e))
- Upgrade deps ([022cad5](https://github.com/kikiutils/node-shared/commit/022cad5))
- Fix lint errors for @kikiutils/eslint-config v12 ([5b07f95](https://github.com/kikiutils/node-shared/commit/5b07f95))
- Upgrade deps ([b01c038](https://github.com/kikiutils/node-shared/commit/b01c038))

### ✅ Tests

- Restore global unstubbing after logger tests that stub process ([1fe9e15](https://github.com/kikiutils/node-shared/commit/1fe9e15))

### ❤️ Contributors

- Kiki-kanri

## v24.0.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v23.0.2...v24.0.0)

### 🚀 Enhancements

- ⚠️  Make EnhancedDate arithmetic and boundary methods immutable ([2ba1caf](https://github.com/kikiutils/node-shared/commit/2ba1caf))
- ⚠️  Make PrecisionNumber arithmetic immutable ([3ac8e55](https://github.com/kikiutils/node-shared/commit/3ac8e55))
- ⚠️  Align PrecisionNumber method names with big.js and add cmp, divToInt, toNearest, sum ([821b8ec](https://github.com/kikiutils/node-shared/commit/821b8ec))

### 💅 Refactors

- Tidy PrecisionNumber and EnhancedDate docs and tests ([737755f](https://github.com/kikiutils/node-shared/commit/737755f))

### 🏡 Chore

- Update package description ([c2a7a5b](https://github.com/kikiutils/node-shared/commit/c2a7a5b))
- Refine package keywords ([e39e77e](https://github.com/kikiutils/node-shared/commit/e39e77e))
- Upgrade deps ([4d62647](https://github.com/kikiutils/node-shared/commit/4d62647))

### ✅ Tests

- Restore spies and unstub envs and globals between tests ([f9b38cc](https://github.com/kikiutils/node-shared/commit/f9b38cc))
- Drop manual mock, env, and global cleanup covered by vitest config ([cf63e41](https://github.com/kikiutils/node-shared/commit/cf63e41))

#### ⚠️ Breaking Changes

- ⚠️  Make EnhancedDate arithmetic and boundary methods immutable ([2ba1caf](https://github.com/kikiutils/node-shared/commit/2ba1caf))
- ⚠️  Make PrecisionNumber arithmetic immutable ([3ac8e55](https://github.com/kikiutils/node-shared/commit/3ac8e55))
- ⚠️  Align PrecisionNumber method names with big.js and add cmp, divToInt, toNearest, sum ([821b8ec](https://github.com/kikiutils/node-shared/commit/821b8ec))

### ❤️ Contributors

- Kiki-kanri

## v23.0.2

[compare changes](https://github.com/kikiutils/node-shared/compare/v23.0.1...v23.0.2)

### 🔥 Performance

- **logger:** Hoist FORCE_COLOR values into a module-level Set ([508e1db](https://github.com/kikiutils/node-shared/commit/508e1db))

### 📖 Documentation

- Restructure README template ([225cd69](https://github.com/kikiutils/node-shared/commit/225cd69))
- Fill in README template and note Bun differences on Path ([36c217e](https://github.com/kikiutils/node-shared/commit/36c217e))
- Trim JSDoc and comments to what the code cannot express ([238265b](https://github.com/kikiutils/node-shared/commit/238265b))

### ✅ Tests

- Prune redundant cases and cover more edge inputs ([f35b978](https://github.com/kikiutils/node-shared/commit/f35b978))
- Prune redundant cases and tighten edge coverage ([540a3e0](https://github.com/kikiutils/node-shared/commit/540a3e0))

### ❤️ Contributors

- Kiki-kanri

## v23.0.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v23.0.0...v23.0.1)

### 🔥 Performance

- **precision-number:** Skip rewrapping results already on the exact constructor ([e1651ce](https://github.com/kikiutils/node-shared/commit/e1651ce))

### 🩹 Fixes

- **logger:** Resolve console.error when reporting diagnostics ([fe6a3b7](https://github.com/kikiutils/node-shared/commit/fe6a3b7))

### 📖 Documentation

- Tidy source comments and JSDoc ([cea0250](https://github.com/kikiutils/node-shared/commit/cea0250))
- **datetime:** Clarify the exclusive end of setEndDateToNextDayStart ranges ([ffe700a](https://github.com/kikiutils/node-shared/commit/ffe700a))

### 🏡 Chore

- Upgrade deps ([5c3d2c8](https://github.com/kikiutils/node-shared/commit/5c3d2c8))

### ✅ Tests

- Prune low-value tests and cover more edge cases ([75c26da](https://github.com/kikiutils/node-shared/commit/75c26da))

### ❤️ Contributors

- Kiki-kanri

## v23.0.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v22.0.0...v23.0.0)

### 🚀 Enhancements

- ⚠️  Remove the `hash` module ([2ed29a9](https://github.com/kikiutils/node-shared/commit/2ed29a9))
- **types:** ⚠️  Keep only `BinaryInput` and `SafePromise` ([109bb58](https://github.com/kikiutils/node-shared/commit/109bb58))
- **datetime:** Add `formatOptionalDate` ([df6cd9a](https://github.com/kikiutils/node-shared/commit/df6cd9a))

### 🔥 Performance

- **storages:** Hex-encode `GETDEL` values with a lookup table ([41e5467](https://github.com/kikiutils/node-shared/commit/41e5467))

### 🩹 Fixes

- **time:** Reject delays that overflow the timer ([6e74585](https://github.com/kikiutils/node-shared/commit/6e74585))
- **math:** Validate `decimalPlaces` in `toPercentageString` ([bf0e2c5](https://github.com/kikiutils/node-shared/commit/bf0e2c5))
- **storages:** Reject invalid TTLs before writing ([6383fe0](https://github.com/kikiutils/node-shared/commit/6383fe0))
- **logger:** Rotate a previous period's file on startup ([0e23b6c](https://github.com/kikiutils/node-shared/commit/0e23b6c))
- **precision-number:** Validate format options and keep `tryFrom` non-throwing for oversized values ([7b0bb4e](https://github.com/kikiutils/node-shared/commit/7b0bb4e))
- **precision-number:** Reject non-number format arguments with `TypeError` ([a581ba6](https://github.com/kikiutils/node-shared/commit/a581ba6))
- **logger:** Pass undecorated browser output as literal text ([e125ce4](https://github.com/kikiutils/node-shared/commit/e125ce4))
- **url:** Allow backslashes in the query and fragment of redirect paths ([ca5cf5b](https://github.com/kikiutils/node-shared/commit/ca5cf5b))
- **math:** Throw `TypeError` for invalid `toPercentageString` input ([bec5184](https://github.com/kikiutils/node-shared/commit/bec5184))
- **time:** Clamp negative delays to avoid runtime warnings ([51f4e76](https://github.com/kikiutils/node-shared/commit/51f4e76))
- **url:** ⚠️  Normalize redirect paths by parsing once ([a5e2f68](https://github.com/kikiutils/node-shared/commit/a5e2f68))

### 💅 Refactors

- Throw `TypeError` for invalid arguments and simplify helpers ([3a50c83](https://github.com/kikiutils/node-shared/commit/3a50c83))
- **redis:** Simplify script runner digest and docs ([0b83d68](https://github.com/kikiutils/node-shared/commit/0b83d68))

### 📖 Documentation

- Keep only non-obvious contracts in comments and TSDoc ([5d36606](https://github.com/kikiutils/node-shared/commit/5d36606))
- Update README ([f926201](https://github.com/kikiutils/node-shared/commit/f926201))
- Update README ([74ca8af](https://github.com/kikiutils/node-shared/commit/74ca8af))

### 🏡 Chore

- ⚠️  Upgrade deps ([355053d](https://github.com/kikiutils/node-shared/commit/355053d))

### ✅ Tests

- **logger:** Derive the custom inspect expectation from the platform path ([2949f04](https://github.com/kikiutils/node-shared/commit/2949f04))
- Cover remaining EnhancedDate, Path, and Bun adapter methods ([e7ec0d7](https://github.com/kikiutils/node-shared/commit/e7ec0d7))
- **storages:** Assert keyed store behavior instead of forwarded calls ([bfd2b47](https://github.com/kikiutils/node-shared/commit/bfd2b47))
- **logger:** Focus tests on observable behavior ([b66f13d](https://github.com/kikiutils/node-shared/commit/b66f13d))
- **classes:** Focus Path and EnhancedDate tests on observable behavior ([7e7482e](https://github.com/kikiutils/node-shared/commit/7e7482e))

#### ⚠️ Breaking Changes

- ⚠️  Remove the `hash` module ([2ed29a9](https://github.com/kikiutils/node-shared/commit/2ed29a9))
- **types:** ⚠️  Keep only `BinaryInput` and `SafePromise` ([109bb58](https://github.com/kikiutils/node-shared/commit/109bb58))
- **url:** ⚠️  Normalize redirect paths by parsing once ([a5e2f68](https://github.com/kikiutils/node-shared/commit/a5e2f68))
- ⚠️  Upgrade deps ([355053d](https://github.com/kikiutils/node-shared/commit/355053d))

### ❤️ Contributors

- Kiki-kanri

## v22.0.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v21.0.0...v22.0.0)

### 🚀 Enhancements

- **path:** Add `lstat()` ([46a0cbb](https://github.com/kikiutils/node-shared/commit/46a0cbb))
- **path:** ⚠️  Add file system helpers and convert file URLs ([d7edd75](https://github.com/kikiutils/node-shared/commit/d7edd75))
- **precision-number:** ⚠️  Validate inputs and keep arithmetic exact ([de8cbb5](https://github.com/kikiutils/node-shared/commit/de8cbb5))
- **enhanced-date:** Add `differenceInSeconds()` and drop restating docs ([9659a6d](https://github.com/kikiutils/node-shared/commit/9659a6d))
- **enhanced-date:** Forward date-fns options on every wrapped function ([e02bbff](https://github.com/kikiutils/node-shared/commit/e02bbff))
- **logger:** ⚠️  Harden diagnostics, console, and file output ([9c20fe8](https://github.com/kikiutils/node-shared/commit/9c20fe8))
- **storages:** Add Bun RedisClient adapter ([fdc1bd3](https://github.com/kikiutils/node-shared/commit/fdc1bd3))
- **storages:** ⚠️  Return whether LRU keyed store writes were stored ([4c9ace3](https://github.com/kikiutils/node-shared/commit/4c9ace3))
- **crypto-hash:** ⚠️  Compute digests with crypto.hash and a buffer output encoding ([b8a9419](https://github.com/kikiutils/node-shared/commit/b8a9419))
- **clipboard:** ⚠️  Resolve clipboard helpers to a boolean ([739058a](https://github.com/kikiutils/node-shared/commit/739058a))
- ⚠️  Remove toCompactNumberString ([78937e3](https://github.com/kikiutils/node-shared/commit/78937e3))
- **string:** ⚠️  Remove randomString ([bc75141](https://github.com/kikiutils/node-shared/commit/bc75141))
- **logger:** ⚠️  Rename rotation options and stats fields, report error details in fallback ([338258a](https://github.com/kikiutils/node-shared/commit/338258a))
- **crypto-hash:** Add timingSafeEqualStrings ([2737721](https://github.com/kikiutils/node-shared/commit/2737721))

### 🩹 Fixes

- **path:** ⚠️  Type `watch()` for Bun and reject ambiguous path inputs ([0dff450](https://github.com/kikiutils/node-shared/commit/0dff450))
- **storages:** Declare msgpack import side effect and correct redis storage docs ([5303a4c](https://github.com/kikiutils/node-shared/commit/5303a4c))
- **types:** Support functional components in ComponentRef ([8b3bb1d](https://github.com/kikiutils/node-shared/commit/8b3bb1d))
- **datetime:** Keep repeated daylight saving hours in date range ends ([131a4a1](https://github.com/kikiutils/node-shared/commit/131a4a1))
- **enum:** Detect numeric enum reverse mappings by their forward entries ([43dccf4](https://github.com/kikiutils/node-shared/commit/43dccf4))
- **math:** Compute toPercentageString exactly and format fallbacks consistently ([55b2dfd](https://github.com/kikiutils/node-shared/commit/55b2dfd))
- **general:** Accept readonly arrays in extractFirstValue ([5d763e7](https://github.com/kikiutils/node-shared/commit/5d763e7))
- **env:** Keep EnvironmentNotFoundError name stable under minification ([cd2387f](https://github.com/kikiutils/node-shared/commit/cd2387f))
- Remove stale number export ([98e1db7](https://github.com/kikiutils/node-shared/commit/98e1db7))
- **precision-number:** Reject results beyond 1000 integer digits ([2b0c307](https://github.com/kikiutils/node-shared/commit/2b0c307))
- **types:** Resolve ComponentRef of functional components to their element ([4edaac4](https://github.com/kikiutils/node-shared/commit/4edaac4))
- **datetime:** Keep next-period starts at local midnight across skipped midnights ([7e1ae76](https://github.com/kikiutils/node-shared/commit/7e1ae76))
- **web:** Collapse leading slashes of the current path before building redirects ([0916149](https://github.com/kikiutils/node-shared/commit/0916149))
- **math:** ⚠️  Restrict toPercentageString inputs to numeric values ([a2e2dd7](https://github.com/kikiutils/node-shared/commit/a2e2dd7))

### 💅 Refactors

- **hash:** Generate noble SHA-3 helpers from one factory ([4ba7c34](https://github.com/kikiutils/node-shared/commit/4ba7c34))
- **time:** Implement delay on top of delayOrThrow ([6f3f46d](https://github.com/kikiutils/node-shared/commit/6f3f46d))
- **path:** ⚠️  Rename symlink to symlinkTo ([33589dc](https://github.com/kikiutils/node-shared/commit/33589dc))
- **storages:** ⚠️  Name TTL units and adapter TTL writes explicitly ([04ce962](https://github.com/kikiutils/node-shared/commit/04ce962))
- **general:** Rename the extractFirstValue fallback parameter ([c4f36a8](https://github.com/kikiutils/node-shared/commit/c4f36a8))

### 📖 Documentation

- Update TODO ([ce9a890](https://github.com/kikiutils/node-shared/commit/ce9a890))
- Drop TSDoc that restates `Path` and `PrecisionNumber` members ([a24de9d](https://github.com/kikiutils/node-shared/commit/a24de9d))
- **redis:** Drop restating script-runner TSDoc ([73e3a76](https://github.com/kikiutils/node-shared/commit/73e3a76))
- Remove restating TSDoc from buffer and element-plus helpers ([0c483cb](https://github.com/kikiutils/node-shared/commit/0c483cb))
- **file:** Merge getFileMimeType return contract into its summary ([be24e01](https://github.com/kikiutils/node-shared/commit/be24e01))
- Remove restating TSDoc from url, vue, and web helpers ([eaa52c4](https://github.com/kikiutils/node-shared/commit/eaa52c4))
- **redis:** Remove duplicated script-runner TSDoc ([1773d2b](https://github.com/kikiutils/node-shared/commit/1773d2b))
- Remove empty todo ([1df400e](https://github.com/kikiutils/node-shared/commit/1df400e))

### 📦 Build

- Require Node.js 24.15.0 and target ES2025 ([5563821](https://github.com/kikiutils/node-shared/commit/5563821))
- ⚠️  Require `rotating-file-stream` 4 for logger rotation ([f0e5836](https://github.com/kikiutils/node-shared/commit/f0e5836))

### 🏡 Chore

- Enable eslint cache and concurrency in lint scripts ([4398cae](https://github.com/kikiutils/node-shared/commit/4398cae))
- Upgrade deps ([4efe4db](https://github.com/kikiutils/node-shared/commit/4efe4db))
- Require a clean working tree for release ([3a64221](https://github.com/kikiutils/node-shared/commit/3a64221))
- Remove cross-env and upgrade deps ([429dc79](https://github.com/kikiutils/node-shared/commit/429dc79))
- Lint code ([4532d4a](https://github.com/kikiutils/node-shared/commit/4532d4a))
- Upgrade deps ([5d739fd](https://github.com/kikiutils/node-shared/commit/5d739fd))
- Upgrade deps ([1182e8c](https://github.com/kikiutils/node-shared/commit/1182e8c))
- Exclude `@kikiutils/tsconfigs` from the minimum release age ([1c89d62](https://github.com/kikiutils/node-shared/commit/1c89d62))
- ⚠️  Upgrade deps ([554bfce](https://github.com/kikiutils/node-shared/commit/554bfce))

### ✅ Tests

- **enhanced-date:** Replace option pass-through table with behavior tests ([856b21f](https://github.com/kikiutils/node-shared/commit/856b21f))

### 🤖 CI

- Rewrite test and coverage workflow ([c74a01e](https://github.com/kikiutils/node-shared/commit/c74a01e))

#### ⚠️ Breaking Changes

- **path:** ⚠️  Add file system helpers and convert file URLs ([d7edd75](https://github.com/kikiutils/node-shared/commit/d7edd75))
- **precision-number:** ⚠️  Validate inputs and keep arithmetic exact ([de8cbb5](https://github.com/kikiutils/node-shared/commit/de8cbb5))
- **logger:** ⚠️  Harden diagnostics, console, and file output ([9c20fe8](https://github.com/kikiutils/node-shared/commit/9c20fe8))
- **storages:** ⚠️  Return whether LRU keyed store writes were stored ([4c9ace3](https://github.com/kikiutils/node-shared/commit/4c9ace3))
- **crypto-hash:** ⚠️  Compute digests with crypto.hash and a buffer output encoding ([b8a9419](https://github.com/kikiutils/node-shared/commit/b8a9419))
- **clipboard:** ⚠️  Resolve clipboard helpers to a boolean ([739058a](https://github.com/kikiutils/node-shared/commit/739058a))
- ⚠️  Remove toCompactNumberString ([78937e3](https://github.com/kikiutils/node-shared/commit/78937e3))
- **string:** ⚠️  Remove randomString ([bc75141](https://github.com/kikiutils/node-shared/commit/bc75141))
- **logger:** ⚠️  Rename rotation options and stats fields, report error details in fallback ([338258a](https://github.com/kikiutils/node-shared/commit/338258a))
- **path:** ⚠️  Type `watch()` for Bun and reject ambiguous path inputs ([0dff450](https://github.com/kikiutils/node-shared/commit/0dff450))
- **math:** ⚠️  Restrict toPercentageString inputs to numeric values ([a2e2dd7](https://github.com/kikiutils/node-shared/commit/a2e2dd7))
- **path:** ⚠️  Rename symlink to symlinkTo ([33589dc](https://github.com/kikiutils/node-shared/commit/33589dc))
- **storages:** ⚠️  Name TTL units and adapter TTL writes explicitly ([04ce962](https://github.com/kikiutils/node-shared/commit/04ce962))
- ⚠️  Require `rotating-file-stream` 4 for logger rotation ([f0e5836](https://github.com/kikiutils/node-shared/commit/f0e5836))
- ⚠️  Upgrade deps ([554bfce](https://github.com/kikiutils/node-shared/commit/554bfce))

### ❤️ Contributors

- Kiki-kanri

## v21.0.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v20.1.3...v21.0.0)

### 🚀 Enhancements

- Add `getErrorMessage`, `joinCjkText` and SHA-256 helpers ([0ef039c](https://github.com/kikiutils/node-shared/commit/0ef039c))
- **path:** ⚠️  Return a `Path` from `toNamespacedPath` ([7bed4cc](https://github.com/kikiutils/node-shared/commit/7bed4cc))

### 💅 Refactors

- ⚠️  Remove unused modules, helpers and types ([5c4d1dc](https://github.com/kikiutils/node-shared/commit/5c4d1dc))
- ⚠️  Rename date and env helpers ([f849c38](https://github.com/kikiutils/node-shared/commit/f849c38))

### 🏡 Chore

- Upgrade deps ([2ce3dc2](https://github.com/kikiutils/node-shared/commit/2ce3dc2))
- Upgrade deps ([8d7de24](https://github.com/kikiutils/node-shared/commit/8d7de24))

#### ⚠️ Breaking Changes

- **path:** ⚠️  Return a `Path` from `toNamespacedPath` ([7bed4cc](https://github.com/kikiutils/node-shared/commit/7bed4cc))
- ⚠️  Remove unused modules, helpers and types ([5c4d1dc](https://github.com/kikiutils/node-shared/commit/5c4d1dc))
- ⚠️  Rename date and env helpers ([f849c38](https://github.com/kikiutils/node-shared/commit/f849c38))

### ❤️ Contributors

- Kiki-kanri

## v20.1.3

[compare changes](https://github.com/kikiutils/node-shared/compare/v20.1.2...v20.1.3)

### 🩹 Fixes

- **url:** Reject redirect paths containing control characters ([9e5e52d](https://github.com/kikiutils/node-shared/commit/9e5e52d))

### 🏡 Chore

- Upgrade deps ([0569f00](https://github.com/kikiutils/node-shared/commit/0569f00))

### ❤️ Contributors

- Kiki-kanri

## v20.1.2

[compare changes](https://github.com/kikiutils/node-shared/compare/v20.1.1...v20.1.2)

### 💅 Refactors

- **scripts:** Rename peer dependency metadata updater to sync ([cc094ef](https://github.com/kikiutils/node-shared/commit/cc094ef))

### 📦 Build

- Generate scoped wildcard package exports from entries ([051558a](https://github.com/kikiutils/node-shared/commit/051558a))
- Regenerate package exports with scoped wildcards ([3bdde55](https://github.com/kikiutils/node-shared/commit/3bdde55))

### 🏡 Chore

- Update ignore files ([aceb847](https://github.com/kikiutils/node-shared/commit/aceb847))

### ❤️ Contributors

- Kiki-kanri

## v20.1.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v20.1.0...v20.1.1)

### 💅 Refactors

- Adopt ts-extras and type-fest utilities ([d950147](https://github.com/kikiutils/node-shared/commit/d950147))

### 🏡 Chore

- Lint code ([c38fa58](https://github.com/kikiutils/node-shared/commit/c38fa58))
- Lint code ([ee81f39](https://github.com/kikiutils/node-shared/commit/ee81f39))
- Resolve type errors ([e45524b](https://github.com/kikiutils/node-shared/commit/e45524b))

### ✅ Tests

- **random:** Preserve promise identity in generator mock ([3413dd8](https://github.com/kikiutils/node-shared/commit/3413dd8))

### ❤️ Contributors

- Kiki-kanri

## v20.1.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v20.0.1...v20.1.0)

### 🚀 Enhancements

- **logger:** Mark log method results as SafePromise ([5c5f62c](https://github.com/kikiutils/node-shared/commit/5c5f62c))

### 🏡 Chore

- Refine template export exclusions and script entrypoint ([4ffddaa](https://github.com/kikiutils/node-shared/commit/4ffddaa))
- Upgrade deps ([57ed9ca](https://github.com/kikiutils/node-shared/commit/57ed9ca))
- Resolve ESLint diagnostics ([c5742eb](https://github.com/kikiutils/node-shared/commit/c5742eb))
- Lint code ([1c5c42d](https://github.com/kikiutils/node-shared/commit/1c5c42d))

### ❤️ Contributors

- Kiki-kanri

## v20.0.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v20.0.0...v20.0.1)

### 📦 Build

- Pin TypeScript override and organize maintenance scripts ([b878c55](https://github.com/kikiutils/node-shared/commit/b878c55))
- Simplify tsdown configuration and add type validation ([5ba0dcb](https://github.com/kikiutils/node-shared/commit/5ba0dcb))

### 🏡 Chore

- Update pnpm config ([17fefba](https://github.com/kikiutils/node-shared/commit/17fefba))
- Refresh `exports` defines ([3fad4a4](https://github.com/kikiutils/node-shared/commit/3fad4a4))

### ❤️ Contributors

- Kiki-kanri

## v20.0.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v19.0.0...v20.0.0)

### 🚀 Enhancements

- **storage:** ⚠️  Add atomic get-and-remove and set-if-absent to Redis storage ([0c7ee34](https://github.com/kikiutils/node-shared/commit/0c7ee34))

### 💅 Refactors

- **logger:** Freeze logger APIs and snapshots ([e6d15d9](https://github.com/kikiutils/node-shared/commit/e6d15d9))

### 🏡 Chore

- Upgrade deps ([2254e3c](https://github.com/kikiutils/node-shared/commit/2254e3c))

#### ⚠️ Breaking Changes

- **storage:** ⚠️  Add atomic get-and-remove and set-if-absent to Redis storage ([0c7ee34](https://github.com/kikiutils/node-shared/commit/0c7ee34))

### ❤️ Contributors

- Kiki-kanri

## v19.0.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v18.3.0...v19.0.0)

### 🚀 Enhancements

- **logger:** Add browser and Node.js loggers with file rotation ([b84190b](https://github.com/kikiutils/node-shared/commit/b84190b))

### 💅 Refactors

- ⚠️  Remove some classes, functions, files and types ([29078de](https://github.com/kikiutils/node-shared/commit/29078de))

### 📖 Documentation

- Update README ([e14d31d](https://github.com/kikiutils/node-shared/commit/e14d31d))
- Update README ([179cd09](https://github.com/kikiutils/node-shared/commit/179cd09))

### 🏡 Chore

- Remove `@typescript-eslint/eslint-plugin` from `overrides` ([9a7922a](https://github.com/kikiutils/node-shared/commit/9a7922a))
- Update `minimumReleaseAgeExcludes` ([362ebd7](https://github.com/kikiutils/node-shared/commit/362ebd7))
- Upgrade deps ([d850636](https://github.com/kikiutils/node-shared/commit/d850636))

#### ⚠️ Breaking Changes

- ⚠️  Remove some classes, functions, files and types ([29078de](https://github.com/kikiutils/node-shared/commit/29078de))

### ❤️ Contributors

- Kiki-kanri

## v18.3.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v18.2.0...v18.3.0)

### 🚀 Enhancements

- **file:** Add binary content MIME detection ([0233718](https://github.com/kikiutils/node-shared/commit/0233718))
- **storage:** Add per-item TTL to LRU keyed store ([57e7a10](https://github.com/kikiutils/node-shared/commit/57e7a10))

### 🩹 Fixes

- **deps:** Pin TypeScript ESLint plugin to avoid false positives ([eadca5a](https://github.com/kikiutils/node-shared/commit/eadca5a))

### 🏡 Chore

- Update `modify-files-permissions.sh` ([e5d2bee](https://github.com/kikiutils/node-shared/commit/e5d2bee))
- Lint code ([93a4997](https://github.com/kikiutils/node-shared/commit/93a4997))
- Update `pnpm-workspace.yaml` ([307ba57](https://github.com/kikiutils/node-shared/commit/307ba57))

### ✅ Tests

- **path:** Fix recursive mkdir path comparison on Windows ([864a993](https://github.com/kikiutils/node-shared/commit/864a993))
- Align unit tests with updated testing standards ([a5a101a](https://github.com/kikiutils/node-shared/commit/a5a101a))

### ❤️ Contributors

- Kiki-kanri

## v18.2.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v18.1.0...v18.2.0)

### 🚀 Enhancements

- **datetime:** Add EnhancedDate boundary and extrema factories ([d9f54a4](https://github.com/kikiutils/node-shared/commit/d9f54a4))

### 🩹 Fixes

- **path:** Support optional stat results on older Node.js runtimes ([685d21e](https://github.com/kikiutils/node-shared/commit/685d21e))

### 🏡 Chore

- Upgrade deps ([60844a5](https://github.com/kikiutils/node-shared/commit/60844a5))

### ✅ Tests

- Streamline unit suites and strengthen behavioral coverage ([d443033](https://github.com/kikiutils/node-shared/commit/d443033))

### ❤️ Contributors

- Kiki-kanri

## v18.1.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v18.0.1...v18.1.0)

### 🚀 Enhancements

- **datetime:** Add chainable EnhancedDate ([2b711a2](https://github.com/kikiutils/node-shared/commit/2b711a2))
- **redis:** Add Lua script runner with configurable retry limits ([ef2c844](https://github.com/kikiutils/node-shared/commit/ef2c844))

### 🩹 Fixes

- Correct readdir overloads and standardize API documentation ([cdd0c50](https://github.com/kikiutils/node-shared/commit/cdd0c50))
- Align Path return types and API documentation with runtime behavior ([64e03d2](https://github.com/kikiutils/node-shared/commit/64e03d2))

### 💅 Refactors

- Standardize class member grouping and path imports ([9c78617](https://github.com/kikiutils/node-shared/commit/9c78617))

### 🏡 Chore

- Update `.gitignore` ([5d5bbc5](https://github.com/kikiutils/node-shared/commit/5d5bbc5))
- Add `pnpm-workspace.yaml` ([bcd3c17](https://github.com/kikiutils/node-shared/commit/bcd3c17))
- Update `pnpm-workspace.yaml` ([fe5e43f](https://github.com/kikiutils/node-shared/commit/fe5e43f))
- Update `pnpm-workspace.yaml` ([5f000dd](https://github.com/kikiutils/node-shared/commit/5f000dd))
- Upgrade deps ([4f0b8da](https://github.com/kikiutils/node-shared/commit/4f0b8da))
- Update `.gitignore` ([87bd40c](https://github.com/kikiutils/node-shared/commit/87bd40c))
- Upgrade deps ([047a892](https://github.com/kikiutils/node-shared/commit/047a892))
- Update ignore files ([d91f81e](https://github.com/kikiutils/node-shared/commit/d91f81e))
- Upgrade deps ([6d64849](https://github.com/kikiutils/node-shared/commit/6d64849))
- Upgrade deps ([dee897a](https://github.com/kikiutils/node-shared/commit/dee897a))

### 🎨 Styles

- **test:** Reformat Path.format assertion ([21a8591](https://github.com/kikiutils/node-shared/commit/21a8591))

### ❤️ Contributors

- Kiki-kanri

## v18.0.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v18.0.0...v18.0.1)

### 🩹 Fixes

- **time:** Restore custom `delay` to avoid `es-toolkit` throwing errors ([210e944](https://github.com/kikiutils/node-shared/commit/210e944))

### ❤️ Contributors

- Kiki-kanri

## v18.0.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v17.0.0...v18.0.0)

### 💅 Refactors

- ⚠️  Remove the `delay` function because `es-toolkit` already provides the same functionality ([4ff7668](https://github.com/kikiutils/node-shared/commit/4ff7668))

#### ⚠️ Breaking Changes

- ⚠️  Remove the `delay` function because `es-toolkit` already provides the same functionality ([4ff7668](https://github.com/kikiutils/node-shared/commit/4ff7668))

### ❤️ Contributors

- Kiki-kanri

## v17.0.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v16.0.0...v17.0.0)

### 🚀 Enhancements

- **time:** ⚠️  Add abort-aware delay helpers ([9ce1111](https://github.com/kikiutils/node-shared/commit/9ce1111))

### 🏡 Chore

- Ignore local AI tooling artifacts ([7cf272b](https://github.com/kikiutils/node-shared/commit/7cf272b))
- Update `modify-files-permissions.sh` ([c56f31f](https://github.com/kikiutils/node-shared/commit/c56f31f))
- Update `modify-files-permissions.sh` ([249c4c8](https://github.com/kikiutils/node-shared/commit/249c4c8))
- Update `modify-files-permissions.sh` ([4c193c3](https://github.com/kikiutils/node-shared/commit/4c193c3))
- Upgrade deps ([fb04379](https://github.com/kikiutils/node-shared/commit/fb04379))

#### ⚠️ Breaking Changes

- **time:** ⚠️  Add abort-aware delay helpers ([9ce1111](https://github.com/kikiutils/node-shared/commit/9ce1111))

### ❤️ Contributors

- Kiki-kanri

## v16.0.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v15.1.1...v16.0.0)

### 🩹 Fixes

- Normalize hash data inputs for node crypto ([6a37431](https://github.com/kikiutils/node-shared/commit/6a37431))

### 💅 Refactors

- ⚠️  Remove `Nullable` type ([2109faf](https://github.com/kikiutils/node-shared/commit/2109faf))

### 🏡 Chore

- Add `.gitattributes` ([4645112](https://github.com/kikiutils/node-shared/commit/4645112))
- Add `.omx/` to `.gitignore` ([a9a8cfa](https://github.com/kikiutils/node-shared/commit/a9a8cfa))
- Update scripts ([723523c](https://github.com/kikiutils/node-shared/commit/723523c))
- Upgrade deps ([6211bb9](https://github.com/kikiutils/node-shared/commit/6211bb9))
- Add eslint dev dep ([2b7dd62](https://github.com/kikiutils/node-shared/commit/2b7dd62))

#### ⚠️ Breaking Changes

- ⚠️  Remove `Nullable` type ([2109faf](https://github.com/kikiutils/node-shared/commit/2109faf))

### ❤️ Contributors

- Kiki-kanri

## v15.1.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v15.1.0...v15.1.1)

### 🩹 Fixes

- **url:** Harden redirect path validation ([ce06bee](https://github.com/kikiutils/node-shared/commit/ce06bee))

### 🏡 Chore

- Upgrade deps ([df4320a](https://github.com/kikiutils/node-shared/commit/df4320a))

### 🤖 CI

- Update node versions ([8f4edfd](https://github.com/kikiutils/node-shared/commit/8f4edfd))

### ❤️ Contributors

- Kiki-kanri

## v15.1.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v15.0.3...v15.1.0)

### 🚀 Enhancements

- Add more methods to `PrecisionNumber` ([b1bf660](https://github.com/kikiutils/node-shared/commit/b1bf660))

### 📖 Documentation

- Remove TODO.md ([ed8ecb3](https://github.com/kikiutils/node-shared/commit/ed8ecb3))
- Update README and jsdoc ([bf35ca7](https://github.com/kikiutils/node-shared/commit/bf35ca7))

### 🏡 Chore

- Upgrade deps ([ead48fd](https://github.com/kikiutils/node-shared/commit/ead48fd))

### ✅ Tests

- Add more test units ([faacc56](https://github.com/kikiutils/node-shared/commit/faacc56))

### ❤️ Contributors

- Kiki-kanri

## v15.0.3

[compare changes](https://github.com/kikiutils/node-shared/compare/v15.0.2...v15.0.3)

### 🏡 Chore

- Upgrade deps ([405e374](https://github.com/kikiutils/node-shared/commit/405e374))

### ❤️ Contributors

- Kiki-kanri

## v15.0.2

[compare changes](https://github.com/kikiutils/node-shared/compare/v15.0.1...v15.0.2)

### 🩹 Fixes

- Validate redirect path to prevent open redirect vulnerability ([0cfa21d](https://github.com/kikiutils/node-shared/commit/0cfa21d))
- Handle zero timeout correctly in EventAwaiter.wait() ([d62031d](https://github.com/kikiutils/node-shared/commit/d62031d))
- Handle infinity and division by zero in toPercentageString() ([7c27d1f](https://github.com/kikiutils/node-shared/commit/7c27d1f))
- Validate range parameters in generateWithNestedRandomLength() ([2d06fd9](https://github.com/kikiutils/node-shared/commit/2d06fd9))
- Preserve URL hash fragment in appendRedirectParamToUrl() ([ba5e15d](https://github.com/kikiutils/node-shared/commit/ba5e15d))
- Handle infinity in toPercentageString and update url tests for hash/empty path behavior ([20bb178](https://github.com/kikiutils/node-shared/commit/20bb178))

### 📖 Documentation

- Clarify empty object behavior in stringifyObjectDeterministically() ([9b982a3](https://github.com/kikiutils/node-shared/commit/9b982a3))
- Clarify keep-alive requirement for usePreserveScroll() ([5783450](https://github.com/kikiutils/node-shared/commit/5783450))
- Update TEST_REVIEW with event-awaiter completion ([e02aff5](https://github.com/kikiutils/node-shared/commit/e02aff5))
- Standardize JSDoc across src/ and storages/ with import examples ([5e86408](https://github.com/kikiutils/node-shared/commit/5e86408))
- Trim README to essential sections, remove Modules & Functions ([eb591fc](https://github.com/kikiutils/node-shared/commit/eb591fc))
- Add module tree to README ([1a951c1](https://github.com/kikiutils/node-shared/commit/1a951c1))
- Add classes/ to README module tree ([7a263e6](https://github.com/kikiutils/node-shared/commit/7a263e6))
- Remove `TEST_REVIEW.md` ([c6fc112](https://github.com/kikiutils/node-shared/commit/c6fc112))

### 🏡 Chore

- Upgrade deps ([038031b](https://github.com/kikiutils/node-shared/commit/038031b))
- Lint code ([c04c8ef](https://github.com/kikiutils/node-shared/commit/c04c8ef))

### ✅ Tests

- Add range validation tests for generateWithNestedRandomLength() ([371048e](https://github.com/kikiutils/node-shared/commit/371048e))
- Add url validation and edge case tests ([199412e](https://github.com/kikiutils/node-shared/commit/199412e))
- Add time.ts abortableDelay tests ([919d253](https://github.com/kikiutils/node-shared/commit/919d253))
- Add event-awaiter.ts full test suite ([f763f9f](https://github.com/kikiutils/node-shared/commit/f763f9f))

### ❤️ Contributors

- Kiki-kanri

## v15.0.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v15.0.0...v15.0.1)

### 🩹 Fixes

- Resolve `randomString` issues ([dd9fda7](https://github.com/kikiutils/node-shared/commit/dd9fda7))

### 🏡 Chore

- Update deps ([8b23202](https://github.com/kikiutils/node-shared/commit/8b23202))
- Update `peerDependencies` ([42b3859](https://github.com/kikiutils/node-shared/commit/42b3859))
- Upgrade deps ([0c9a9d3](https://github.com/kikiutils/node-shared/commit/0c9a9d3))
- Upgrade deps ([482450f](https://github.com/kikiutils/node-shared/commit/482450f))

### ✅ Tests

- Update string units ([5a7b939](https://github.com/kikiutils/node-shared/commit/5a7b939))

### ❤️ Contributors

- Kiki-kanri

## v15.0.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v14.1.2...v15.0.0)

### 🏡 Chore

- Update vscode settings ([7b2f6f9](https://github.com/kikiutils/node-shared/commit/7b2f6f9))
- Update eslint config ([77a5f00](https://github.com/kikiutils/node-shared/commit/77a5f00))
- Update deps, tsdown config and package scripts ([5ada952](https://github.com/kikiutils/node-shared/commit/5ada952))
- Update deps and configs ([6082b0e](https://github.com/kikiutils/node-shared/commit/6082b0e))
- ⚠️  Remove `fs-extra` dep and remove the relate methods from `Path` class ([e56fd3b](https://github.com/kikiutils/node-shared/commit/e56fd3b))
- Lint code ([e2d0465](https://github.com/kikiutils/node-shared/commit/e2d0465))

#### ⚠️ Breaking Changes

- ⚠️  Remove `fs-extra` dep and remove the relate methods from `Path` class ([e56fd3b](https://github.com/kikiutils/node-shared/commit/e56fd3b))

### ❤️ Contributors

- Kiki-kanri

## v14.1.2

[compare changes](https://github.com/kikiutils/node-shared/compare/v14.1.1...v14.1.2)

### 🏡 Chore

- Update deps ([6a1d2ec](https://github.com/kikiutils/node-shared/commit/6a1d2ec))

### ❤️ Contributors

- Kiki-kanri

## v14.1.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v14.1.0...v14.1.1)

### 🩹 Fixes

- Adjust `customExports` order in `tsdown.config` to move wildcard (`*`) exports to the end ([0b3f357](https://github.com/kikiutils/node-shared/commit/0b3f357))

### 🏡 Chore

- Update deps ([3cfd593](https://github.com/kikiutils/node-shared/commit/3cfd593))

### ❤️ Contributors

- Kiki-kanri

## v14.1.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v14.0.1...v14.1.0)

### 🚀 Enhancements

- Update `toBuffer` and `BinaryInput` to accept more input types ([ddc922d](https://github.com/kikiutils/node-shared/commit/ddc922d))

### 🏡 Chore

- Update deps ([d775335](https://github.com/kikiutils/node-shared/commit/d775335))

### ❤️ Contributors

- Kiki-kanri

## v14.0.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v14.0.0...v14.0.1)

### 🏡 Chore

- Remove `superjson` ([be45ba1](https://github.com/kikiutils/node-shared/commit/be45ba1))
- Upgrade deps ([7a8d3ec](https://github.com/kikiutils/node-shared/commit/7a8d3ec))

### ❤️ Contributors

- Kiki-kanri

## v14.0.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v13.6.1...v14.0.0)

### 🚀 Enhancements

- Add redis-related storages files ([7bee0ac](https://github.com/kikiutils/node-shared/commit/7bee0ac))
- Add `createLruKeyedStore` ([b2ea275](https://github.com/kikiutils/node-shared/commit/b2ea275))

### 🏡 Chore

- ⚠️  Remove all storage-related files ([354e8df](https://github.com/kikiutils/node-shared/commit/354e8df))

#### ⚠️ Breaking Changes

- ⚠️  Remove all storage-related files ([354e8df](https://github.com/kikiutils/node-shared/commit/354e8df))

### ❤️ Contributors

- Kiki-kanri

## v13.6.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v13.6.0...v13.6.1)

### 🩹 Fixes

- Update `createElFormItemRuleWithDefaults` to use `FormItemRule['message']` as the type for `message` parameter ([f202dde](https://github.com/kikiutils/node-shared/commit/f202dde))

### 🏡 Chore

- Upgrade deps ([95a0116](https://github.com/kikiutils/node-shared/commit/95a0116))

### ❤️ Contributors

- Kiki-kanri

## v13.6.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v13.5.2...v13.6.0)

### 🚀 Enhancements

- Add `delay` utils ([46bd9c4](https://github.com/kikiutils/node-shared/commit/46bd9c4))

### 🏡 Chore

- Upgrade devDependencies ([aca04e8](https://github.com/kikiutils/node-shared/commit/aca04e8))
- Replace `@kikiutils/changelogen` with `changelogen` ([8d1d648](https://github.com/kikiutils/node-shared/commit/8d1d648))
- Update script ([44312fb](https://github.com/kikiutils/node-shared/commit/44312fb))
- Update `pnpm.onlyBuiltDependencies` ([9788a78](https://github.com/kikiutils/node-shared/commit/9788a78))
- Upgrade dependencies ([d4ff884](https://github.com/kikiutils/node-shared/commit/d4ff884))
- Upgrade dependencies ([1b5f510](https://github.com/kikiutils/node-shared/commit/1b5f510))
- Update tsdown config ([59407a9](https://github.com/kikiutils/node-shared/commit/59407a9))
- Disable tsdown `fixedExtension` config ([9039405](https://github.com/kikiutils/node-shared/commit/9039405))
- Update eslint config ([e75c3d7](https://github.com/kikiutils/node-shared/commit/e75c3d7))
- Upgrade deps ([85be5bd](https://github.com/kikiutils/node-shared/commit/85be5bd))
- Add missing deps ([2b6325c](https://github.com/kikiutils/node-shared/commit/2b6325c))
- Rename `delay` to `abortableDelay` ([5aab046](https://github.com/kikiutils/node-shared/commit/5aab046))

### 🤖 CI

- Update config file ([cfba23c](https://github.com/kikiutils/node-shared/commit/cfba23c))

### ❤️ Contributors

- Kiki-kanri

## v13.5.2

[compare changes](https://github.com/kikiutils/node-shared/compare/v13.5.1...v13.5.2)

### 💅 Refactors

- Change `toBuffer` parameter type to `BinaryInput` (same as original) ([09abf4c](https://github.com/kikiutils/node-shared/commit/09abf4c))
- Rename func parameters in `arr.map` and similar methods to `item` for consistency ([c5768ac](https://github.com/kikiutils/node-shared/commit/c5768ac))
- Tidy up code ([1a92f2c](https://github.com/kikiutils/node-shared/commit/1a92f2c))
- Tidy up code ([523d13d](https://github.com/kikiutils/node-shared/commit/523d13d))

### 🏡 Chore

- Add `.editorconfig` ([11056ce](https://github.com/kikiutils/node-shared/commit/11056ce))
- Update dependencies and adjust `@noble/hashes` import path ([bef1d7d](https://github.com/kikiutils/node-shared/commit/bef1d7d))
- Upgrade dependencies ([1b070b2](https://github.com/kikiutils/node-shared/commit/1b070b2))

### ❤️ Contributors

- kiki-kanri

## v13.5.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v13.5.0...v13.5.1)

### 🏡 Chore

- Update `peerDependencies` ([da1b817](https://github.com/kikiutils/node-shared/commit/da1b817))

### ❤️ Contributors

- kiki-kanri

## v13.5.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v13.4.0...v13.5.0)

### 🚀 Enhancements

- Migrate contents of `@kikiutils/classes` into this package ([51b9915](https://github.com/kikiutils/node-shared/commit/51b9915))
- Migrate contents of `@kikiutils/types` into this package ([c70b093](https://github.com/kikiutils/node-shared/commit/c70b093))

### 🩹 Fixes

- Ensure tsdown `customExports` returns after deleting keys containing internals ([7324bab](https://github.com/kikiutils/node-shared/commit/7324bab))

### 💅 Refactors

- Change all import paths to relative paths ([de21635](https://github.com/kikiutils/node-shared/commit/de21635))
- Cleanup code ([206b234](https://github.com/kikiutils/node-shared/commit/206b234))

### 📦 Build

- Update `customExports` rules to enable IDE import hints for package usage ([e4111c0](https://github.com/kikiutils/node-shared/commit/e4111c0))
- Update `customExports` rules to enable IDE import hints for package usage ([fa88888](https://github.com/kikiutils/node-shared/commit/fa88888))

### 🏡 Chore

- Remove alias config ([e353604](https://github.com/kikiutils/node-shared/commit/e353604))
- Change `update-peer-dependencies-meta.ts` to non-executable permission file ([62a7690](https://github.com/kikiutils/node-shared/commit/62a7690))
- Update base tsconfig ([26f4158](https://github.com/kikiutils/node-shared/commit/26f4158))

### ❤️ Contributors

- kiki-kanri

## v13.4.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v13.3.0...v13.4.0)

### 🚀 Enhancements

- **EventAwaiter:** Add `triggerAll` method ([117ec6a](https://github.com/kikiutils/node-shared/commit/117ec6a))

### ❤️ Contributors

- kiki-kanri

## v13.3.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v13.2.0...v13.3.0)

### 🚀 Enhancements

- **EventAwaiter:** Add signal param to wait method ([94d4f0d](https://github.com/kikiutils/node-shared/commit/94d4f0d))

### ❤️ Contributors

- kiki-kanri

## v13.2.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v13.1.0...v13.2.0)

### 🚀 Enhancements

- **EventAwaiter:** Add mode param to wait and new methods ([533a479](https://github.com/kikiutils/node-shared/commit/533a479))

### 🩹 Fixes

- Make value parameter in `EventAwaiter.trigger` required to avoid accidental omission ([57a6bac](https://github.com/kikiutils/node-shared/commit/57a6bac))

### ❤️ Contributors

- kiki-kanri

## v13.1.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v13.0.1...v13.1.0)

### 🚀 Enhancements

- Add `update-peer-dependencies-meta.ts` ([643c006](https://github.com/kikiutils/node-shared/commit/643c006))
- Add `EventAwaiter` class ([6dcf2bf](https://github.com/kikiutils/node-shared/commit/6dcf2bf))

### 🩹 Fixes

- Add missing -b flag to typecheck command ([cf0c795](https://github.com/kikiutils/node-shared/commit/cf0c795))
- Remove custom exports configuration from tsdown ([efb18bc](https://github.com/kikiutils/node-shared/commit/efb18bc))
- Remove tsdown `remove-types-js` plugin ([6922c2f](https://github.com/kikiutils/node-shared/commit/6922c2f))
- Remove tsdown remove-types-js plugin and custom exports configuration ([735a3a9](https://github.com/kikiutils/node-shared/commit/735a3a9))

### 💅 Refactors

- Unify import paths across all files to use `@/` alias where possible ([d6f61cc](https://github.com/kikiutils/node-shared/commit/d6f61cc))

### 📖 Documentation

- Update README ([63ba464](https://github.com/kikiutils/node-shared/commit/63ba464))

### 📦 Build

- Clean up js files under `dist/types` after tsdown build and update exports config ([2affd31](https://github.com/kikiutils/node-shared/commit/2affd31))
- Clean up js files under `dist/types` after tsdown build and update exports config ([299e647](https://github.com/kikiutils/node-shared/commit/299e647))
- Clean up js files under `dist/types` after tsdown build and update exports config ([6fa1d2b](https://github.com/kikiutils/node-shared/commit/6fa1d2b))
- Update tsdown config to treat all dependencies as external ([f5e4f7a](https://github.com/kikiutils/node-shared/commit/f5e4f7a))
- Update tsdown customExports to remove entries with keys containing "internals" ([59b1622](https://github.com/kikiutils/node-shared/commit/59b1622))
- Update tsdown entry ([2e67d6b](https://github.com/kikiutils/node-shared/commit/2e67d6b))
- Set tsdown external from package.json instead of using wildcard * ([7dc5f28](https://github.com/kikiutils/node-shared/commit/7dc5f28))

### 🏡 Chore

- Update all scripts ([fa5e797](https://github.com/kikiutils/node-shared/commit/fa5e797))
- Set minimum supported version to 22.12.0 ([76e8cc1](https://github.com/kikiutils/node-shared/commit/76e8cc1))
- Upgrade dependencies ([7c57018](https://github.com/kikiutils/node-shared/commit/7c57018))

### ❤️ Contributors

- kiki-kanri

## v13.0.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v13.0.0...v13.0.1)

### 🩹 Fixes

- Resolve alias configuration error in tsdown setup ([656e2e0](https://github.com/kikiutils/node-shared/commit/656e2e0))

### 💅 Refactors

- Remove unnecessary code ([60e1bed](https://github.com/kikiutils/node-shared/commit/60e1bed))

### 🏡 Chore

- Update eslint config ([99cd82e](https://github.com/kikiutils/node-shared/commit/99cd82e))
- Update tsdown entry ([9cbb6bb](https://github.com/kikiutils/node-shared/commit/9cbb6bb))
- Disable `isolatedDeclarations` ([85f066e](https://github.com/kikiutils/node-shared/commit/85f066e))
- Update eslint config ([09d584b](https://github.com/kikiutils/node-shared/commit/09d584b))

### ❤️ Contributors

- kiki-kanri

## v13.0.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v12.0.0...v13.0.0)

### 💅 Refactors

- **tsconfig:** Separate references so src and tests use different settings ([df472e2](https://github.com/kikiutils/node-shared/commit/df472e2))

### 📦 Build

- ⚠️ Switch builder to tsdown and convert package to pure ESM ([d307be4](https://github.com/kikiutils/node-shared/commit/d307be4))

### 🏡 Chore

- **ci:** Remove pnpm cache configure in workflow ([abc0801](https://github.com/kikiutils/node-shared/commit/abc0801))
- ⚠️ Drop support for Node.js 20, set minimum supported version to 22 ([3319820](https://github.com/kikiutils/node-shared/commit/3319820))
- Upgrade devDependencies ([57244a0](https://github.com/kikiutils/node-shared/commit/57244a0))
- Set tsdown alias and tsconfig paths ([be49779](https://github.com/kikiutils/node-shared/commit/be49779))
- Update tsdown config ([fc9e7cb](https://github.com/kikiutils/node-shared/commit/fc9e7cb))
- Change some file import path ([ccdbd7c](https://github.com/kikiutils/node-shared/commit/ccdbd7c))
- Add `tsconfig.base.json` ([f6ba6dd](https://github.com/kikiutils/node-shared/commit/f6ba6dd))

### ✅ Tests

- Fix vitest config to correctly load tsconfig and aliases ([0522f79](https://github.com/kikiutils/node-shared/commit/0522f79))

#### ⚠️ Breaking Changes

- ⚠️ Switch builder to tsdown and convert package to pure ESM ([d307be4](https://github.com/kikiutils/node-shared/commit/d307be4))
- ⚠️ Drop support for Node.js 20, set minimum supported version to 22 ([3319820](https://github.com/kikiutils/node-shared/commit/3319820))

### ❤️ Contributors

- kiki-kanri

## v12.0.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v11.0.0...v12.0.0)

### 📖 Documentation

- Update README ([7a5271a](https://github.com/kikiutils/node-shared/commit/7a5271a))

### 🏡 Chore

- Bump tsconfig target to es2023 ([b9185b7](https://github.com/kikiutils/node-shared/commit/b9185b7))
- Update `.gitignore` ([1465997](https://github.com/kikiutils/node-shared/commit/1465997))
- Update dependencies ([ce82348](https://github.com/kikiutils/node-shared/commit/ce82348))
- Update `hash.ts` to align with new package version ([6472b76](https://github.com/kikiutils/node-shared/commit/6472b76))
- Set `peerDependencies` and `peerDependenciesMeta` in `package.json` ([bfe85cb](https://github.com/kikiutils/node-shared/commit/bfe85cb))
- ⚠️ Set Node.js version requirement to >=20.19 ([a7c80ad](https://github.com/kikiutils/node-shared/commit/a7c80ad))
- **ci:** Configure pnpm cache in workflow ([79e2264](https://github.com/kikiutils/node-shared/commit/79e2264))

### ✅ Tests

- Organize test units ([e8729df](https://github.com/kikiutils/node-shared/commit/e8729df))
- Use `getMockedMillify` to fetch mocked `millify` in each it block ([5f80763](https://github.com/kikiutils/node-shared/commit/5f80763))
- Tidy up `tests/general.test.ts` unit ([2424bc9](https://github.com/kikiutils/node-shared/commit/2424bc9))

#### ⚠️ Breaking Changes

- ⚠️ Set Node.js version requirement to >=20.19 ([a7c80ad](https://github.com/kikiutils/node-shared/commit/a7c80ad))

### ❤️ Contributors

- kiki-kanri

## v11.0.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v10.4.1...v11.0.0)

### 🏡 Chore

- ⚠️ Drop support for Node.js 18.12.1, set minimum supported version to 20 ([32c6ad3](https://github.com/kikiutils/node-shared/commit/32c6ad3))

#### ⚠️ Breaking Changes

- ⚠️ Drop support for Node.js 18.12.1, set minimum supported version to 20 ([32c6ad3](https://github.com/kikiutils/node-shared/commit/32c6ad3))

### ❤️ Contributors

- kiki-kanri

## v10.4.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v10.4.0...v10.4.1)

### 🩹 Fixes

- Expand accepted input types for `toBuffer` function ([d883771](https://github.com/kikiutils/node-shared/commit/d883771))

### ❤️ Contributors

- kiki-kanri

## v10.4.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v10.3.0...v10.4.0)

### 🚀 Enhancements

- Add `toBuffer` utils ([a197e76](https://github.com/kikiutils/node-shared/commit/a197e76))

### 🏡 Chore

- Clean up logger and error messages by removing periods and other punctuation ([ae2f3e9](https://github.com/kikiutils/node-shared/commit/ae2f3e9))
- Remove trailing periods from some JSDoc descriptions ([be7484c](https://github.com/kikiutils/node-shared/commit/be7484c))

### ✅ Tests

- Add buffer unit ([fdb30f5](https://github.com/kikiutils/node-shared/commit/fdb30f5))
- Tidy up units ([3c18721](https://github.com/kikiutils/node-shared/commit/3c18721))
- Increase buffer unit time threshold to 10ms for `should not create unnecessary copies for Buffer input` ([f362f15](https://github.com/kikiutils/node-shared/commit/f362f15))

### ❤️ Contributors

- kiki-kanri

## v10.3.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v10.2.1...v10.3.0)

### 🚀 Enhancements

- **enum:** Update `src/enum.ts` ([dbe65d4](https://github.com/kikiutils/node-shared/commit/dbe65d4))

### 🏡 Chore

- Update dependencies and modify scripts ([374cc56](https://github.com/kikiutils/node-shared/commit/374cc56))
- Upgrade dependencies ([6f7e3bf](https://github.com/kikiutils/node-shared/commit/6f7e3bf))

### ✅ Tests

- Change vitest config file to mjs ([5c3bc1f](https://github.com/kikiutils/node-shared/commit/5c3bc1f))

### ❤️ Contributors

- kiki-kanri

## v10.2.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v10.2.0...v10.2.1)

### ✅ Tests

- Change vitest config file to mjs ([90c1428](https://github.com/kikiutils/node-shared/commit/90c1428))

### ❤️ Contributors

- kiki-kanri

## v10.2.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v10.1.2...v10.2.0)

### 🚀 Enhancements

- Add `stringifyObjectDeterministically` utils and test unit ([1693fcc](https://github.com/kikiutils/node-shared/commit/1693fcc))

### 🏡 Chore

- Upgrade dependencies and remove `@types/node` ([32aaf31](https://github.com/kikiutils/node-shared/commit/32aaf31))
- Wrap all variable expansions in scripts with `${}` ([82c47c9](https://github.com/kikiutils/node-shared/commit/82c47c9))

### ✅ Tests

- Update some units ([6422b6f](https://github.com/kikiutils/node-shared/commit/6422b6f))

### 🤖 CI

- Set `--prod=false` when install dependencies ([93d7945](https://github.com/kikiutils/node-shared/commit/93d7945))
- Remove `--prod=false` flag when install dependencies ([249def0](https://github.com/kikiutils/node-shared/commit/249def0))

### ❤️ Contributors

- kiki-kanri

## v10.1.2

[compare changes](https://github.com/kikiutils/node-shared/compare/v10.1.1...v10.1.2)

### 🏡 Chore

- Split `tsconfig` and create build-specific config for production builds ([564b6d2](https://github.com/kikiutils/node-shared/commit/564b6d2))
- **vitest:** Configure coverage to collect files only under `src/` ([e2c7f65](https://github.com/kikiutils/node-shared/commit/e2c7f65))

### ❤️ Contributors

- kiki-kanri

## v10.1.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v10.1.0...v10.1.1)

### 🩹 Fixes

- Resolve eslint reported warnings ([569f9e4](https://github.com/kikiutils/node-shared/commit/569f9e4))

### 📖 Documentation

- Update README ([d35c1ad](https://github.com/kikiutils/node-shared/commit/d35c1ad))

### 🏡 Chore

- **scripts:** Ensure all scripts `cd` to their current directory correctly ([5362c3b](https://github.com/kikiutils/node-shared/commit/5362c3b))
- Set `--max-warnings=0` for `lint` and `lint:fix` ([bffe476](https://github.com/kikiutils/node-shared/commit/bffe476))
- Set eslint config to enable `lib` mode ([59e03e4](https://github.com/kikiutils/node-shared/commit/59e03e4))
- Disable `ts/explicit-function-return-type` eslint rule ([5190f6b](https://github.com/kikiutils/node-shared/commit/5190f6b))
- Lint code ([f8f0974](https://github.com/kikiutils/node-shared/commit/f8f0974))
- **test:** Migrate from `jest` to `vitest` ([9a9d869](https://github.com/kikiutils/node-shared/commit/9a9d869))

### ✅ Tests

- Migrate to vitest and remove `consola` and `pino` units ([06180f2](https://github.com/kikiutils/node-shared/commit/06180f2))

### ❤️ Contributors

- kiki-kanri

## v10.1.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v10.0.0...v10.1.0)

### 🚀 Enhancements

- Add `assignUrlWithRedirectParamFromCurrentLocation` ([039bb57](https://github.com/kikiutils/node-shared/commit/039bb57))

### 📖 Documentation

- Update README ([b876c85](https://github.com/kikiutils/node-shared/commit/b876c85))

### 🏡 Chore

- Update ignore files ([c81c294](https://github.com/kikiutils/node-shared/commit/c81c294))

### 🤖 CI

- Update test workflow ([1519e46](https://github.com/kikiutils/node-shared/commit/1519e46))
- Update condition for uploading to Codecov in workflow job ([39851ac](https://github.com/kikiutils/node-shared/commit/39851ac))

### ❤️ Contributors

- kiki-kanri

## v10.0.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v9.3.1...v10.0.0)

### 🚀 Enhancements

- ⚠️ Simplify `createKeyedLruStore` typing and drop type constraints on LRUCache instance ([955e944](https://github.com/kikiutils/node-shared/commit/955e944))
- Add `createElFormItemRuleWithDefaults` and test unit ([ee871e4](https://github.com/kikiutils/node-shared/commit/ee871e4))

### 💅 Refactors

- Make `store.setItem` from `createKeyedLruStore` return void ([104a4d7](https://github.com/kikiutils/node-shared/commit/104a4d7))

### 📖 Documentation

- Update JSDoc comments ([8eea7cc](https://github.com/kikiutils/node-shared/commit/8eea7cc))

### 🏡 Chore

- Upgrade dependencies ([23d3692](https://github.com/kikiutils/node-shared/commit/23d3692))

### ✅ Tests

- Add unit tests for `lru storage` ([c651559](https://github.com/kikiutils/node-shared/commit/c651559))

#### ⚠️ Breaking Changes

- ⚠️ Simplify `createKeyedLruStore` typing and drop type constraints on LRUCache instance ([955e944](https://github.com/kikiutils/node-shared/commit/955e944))

### ❤️ Contributors

- kiki-kanri

## v9.3.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v9.3.0...v9.3.1)

### 🩹 Fixes

- Correct `exports` field in package.json ([aea4514](https://github.com/kikiutils/node-shared/commit/aea4514))

### 🏡 Chore

- Upgrade dependencies ([b8a5b21](https://github.com/kikiutils/node-shared/commit/b8a5b21))

### ❤️ Contributors

- kiki-kanri

## v9.3.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v9.2.0...v9.3.0)

### 🚀 Enhancements

- Add `enhancedLocalStorage`, `createKeyedEnhancedLocalStore` and related files and dependencies ([67dcb21](https://github.com/kikiutils/node-shared/commit/67dcb21))
- `createKeyedEnhancedLocalStore` return object add `resolveKey` method ([c11ffb0](https://github.com/kikiutils/node-shared/commit/c11ffb0))
- Add `createEnhancedRedisStorage`, `createKeyedEnhancedRedisStore` and related files and dependencies ([2c1cbb5](https://github.com/kikiutils/node-shared/commit/2c1cbb5))
- Add `createKeyedLruStore` and related files and dependencies ([b34b852](https://github.com/kikiutils/node-shared/commit/b34b852))

### 🩹 Fixes

- Update `checkAndGetEnvValue` to only treat `undefined` as unset, not other falsy values ([c3c054b](https://github.com/kikiutils/node-shared/commit/c3c054b))

### 📖 Documentation

- Tidy up `createKeyedEnhancedLocalStore` jsdoc ([f508402](https://github.com/kikiutils/node-shared/commit/f508402))
- Update README, package description and keywords ([92ea06e](https://github.com/kikiutils/node-shared/commit/92ea06e))

### 🏡 Chore

- Move `src/storage/enhanced-local` to `src/storage/enhanced/` ([314d152](https://github.com/kikiutils/node-shared/commit/314d152))
- Make `createKeyedEnhancedLocalStore` return object is freezed ([4ccf950](https://github.com/kikiutils/node-shared/commit/4ccf950))
- Update package exports config and build command ([195e225](https://github.com/kikiutils/node-shared/commit/195e225))

### ✅ Tests

- Add empty `createKeyedLruStore` test unit ([1ec7494](https://github.com/kikiutils/node-shared/commit/1ec7494))

### ❤️ Contributors

- kiki-kanri

## v9.2.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v9.1.0...v9.2.0)

### 🚀 Enhancements

- Add `copyBlobToClipboard`  and `copyTextToClipboard` utils ([9a355aa](https://github.com/kikiutils/node-shared/commit/9a355aa))

### 📖 Documentation

- Update README ([a182292](https://github.com/kikiutils/node-shared/commit/a182292))

### ✅ Tests

- Add empty clipboard test unit ([172cb3d](https://github.com/kikiutils/node-shared/commit/172cb3d))

### ❤️ Contributors

- kiki-kanri

## v9.1.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v9.0.0...v9.1.0)

### 🚀 Enhancements

- Add vue `usePreserveScroll` composition ([f45136f](https://github.com/kikiutils/node-shared/commit/f45136f))
- Add vue `clearIntervalRef` and `clearTimeoutRef` utils ([2b92f27](https://github.com/kikiutils/node-shared/commit/2b92f27))
- Add `appendRedirectParamToUrl`, `appendRedirectParamFromCurrentRouteToUrl` and `appendRedirectParamFromCurrentLocationToUrl` utils ([0d78efa](https://github.com/kikiutils/node-shared/commit/0d78efa))

### 📖 Documentation

- Update jsdoc in all files ([3efe598](https://github.com/kikiutils/node-shared/commit/3efe598))
- Update README ([3e5d64c](https://github.com/kikiutils/node-shared/commit/3e5d64c))

### ✅ Tests

- Organize and split all test suites ([9695a3a](https://github.com/kikiutils/node-shared/commit/9695a3a))
- Add url test unit ([3f7bc75](https://github.com/kikiutils/node-shared/commit/3f7bc75))
- Add web test unit ([8c855bc](https://github.com/kikiutils/node-shared/commit/8c855bc))
- Add vue test unit ([0e6461a](https://github.com/kikiutils/node-shared/commit/0e6461a))

### ❤️ Contributors

- kiki-kanri

## v9.0.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v8.0.2...v9.0.0)

### 📖 Documentation

- Update README badges urls ([499bc71](https://github.com/kikiutils/node-shared/commit/499bc71))
- Replace `%2F` with `/` in badge URLs in README ([4aaf916](https://github.com/kikiutils/node-shared/commit/4aaf916))
- Update README and package desc and keywords ([0d7f9b4](https://github.com/kikiutils/node-shared/commit/0d7f9b4))

### 🏡 Chore

- Add option to `upgrade-dependencies.sh` to clean `node_modules` and `pnpm-lock.yaml` before upgrading ([e542b14](https://github.com/kikiutils/node-shared/commit/e542b14))
- Upgrade dependencies ([d3ee5a7](https://github.com/kikiutils/node-shared/commit/d3ee5a7))
- Ensure all scripts change to their own directory before execution ([9be5fbf](https://github.com/kikiutils/node-shared/commit/9be5fbf))
- Upgrade dependencies ([e0ae8a2](https://github.com/kikiutils/node-shared/commit/e0ae8a2))
- Lint code ([bbe6990](https://github.com/kikiutils/node-shared/commit/bbe6990))
- ⚠️ Update package name and repository URL ([b814a3b](https://github.com/kikiutils/node-shared/commit/b814a3b))

#### ⚠️ Breaking Changes

- ⚠️ Update package name and repository URL ([b814a3b](https://github.com/kikiutils/node-shared/commit/b814a3b))

### ❤️ Contributors

- kiki-kanri

## v8.0.2

[compare changes](https://github.com/kikiutils/node-shared/compare/v8.0.1...v8.0.2)

### 💅 Refactors

- Replace all import * as and default imports with named imports in test files ([7fc3210](https://github.com/kikiutils/node-shared/commit/7fc3210))
- Remove redundant type assertions ([ddf011c](https://github.com/kikiutils/node-shared/commit/ddf011c))
- Replace if-else chain with switch in `getDateRangeFromDate` ([72ba2e2](https://github.com/kikiutils/node-shared/commit/72ba2e2))

### 📖 Documentation

- Update README ([1704ec7](https://github.com/kikiutils/node-shared/commit/1704ec7))

### 🏡 Chore

- Format script ([16ca049](https://github.com/kikiutils/node-shared/commit/16ca049))
- Update file permissions after installing or updating dependencies ([d141f76](https://github.com/kikiutils/node-shared/commit/d141f76))
- Add `--hideAuthorEmail` flag to bumplog command ([382091b](https://github.com/kikiutils/node-shared/commit/382091b))
- Add typecheck command to package.json scripts ([2a1f7e0](https://github.com/kikiutils/node-shared/commit/2a1f7e0))
- Rename `jest.config.js` to `jest.config.mjs` ([76371a1](https://github.com/kikiutils/node-shared/commit/76371a1))
- Reorder lint, test, and build steps in release command ([b63dcb4](https://github.com/kikiutils/node-shared/commit/b63dcb4))
- Disable `isolatedDeclarations` in tsconfig ([ed1636f](https://github.com/kikiutils/node-shared/commit/ed1636f))
- Update `modify-files-permissions.sh` ([89f72e3](https://github.com/kikiutils/node-shared/commit/89f72e3))

### ✅ Tests

- Add pass test unit ([d7b98bd](https://github.com/kikiutils/node-shared/commit/d7b98bd))
- Update datetime `getDateRangeFromDate` test unit ([f16130e](https://github.com/kikiutils/node-shared/commit/f16130e))

### 🤖 CI

- Add test github workflow config file ([dd421d1](https://github.com/kikiutils/node-shared/commit/dd421d1))

### ❤️ Contributors

- kiki-kanri

## v8.0.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v8.0.0...v8.0.1)

### 🏡 Chore

- Set `sideEffects` to false in package.json ([331c0d8](https://github.com/kikiutils/node-shared/commit/331c0d8))

### ❤️ Contributors

- kiki-kanri

## v8.0.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v7.1.0...v8.0.0)

### 💅 Refactors

- ⚠️ Remove all default export ([a6d6a54](https://github.com/kikiutils/node-shared/commit/a6d6a54))
- Update import style for some modules ([fa9947e](https://github.com/kikiutils/node-shared/commit/fa9947e))

### 🏡 Chore

- Upgrade dependencies ([bebb21b](https://github.com/kikiutils/node-shared/commit/bebb21b))

#### ⚠️ Breaking Changes

- ⚠️ Remove all default export ([a6d6a54](https://github.com/kikiutils/node-shared/commit/a6d6a54))

### ❤️ Contributors

- kiki-kanri

## v7.1.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v7.0.0...v7.1.0)

### 🚀 Enhancements

- Add `generateWithNestedRandomLength` utils and test unit ([39cd4eb](https://github.com/kikiutils/node-shared/commit/39cd4eb))

### ❤️ Contributors

- kiki-kanri

## v7.0.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v6.0.1...v7.0.0)

### 🚀 Enhancements

- ⚠️ Remove `randomAlphabeticString` and `randomLowerCaseAlphabeticString`, then add `randomString` utils ([fe87907](https://github.com/kikiutils/node-shared/commit/fe87907))

### 💅 Refactors

- ⚠️ Rename `flattenToSingleValue` to `extractFirstValue` ([cd5ad41](https://github.com/kikiutils/node-shared/commit/cd5ad41))
- ⚠️ Rename `formatDateOrTimestamp` to `formatDate` ([089b408](https://github.com/kikiutils/node-shared/commit/089b408))
- Remove unnecessary `as string` in `checkAndGetEnvValue` ([7430a1c](https://github.com/kikiutils/node-shared/commit/7430a1c))
- ⚠️ Rename `calculateToPercentageString` to `toPercentageString` ([cf37e26](https://github.com/kikiutils/node-shared/commit/cf37e26))
- ⚠️ Rename `prettyNumberToString` to `toCompactNumberString` ([d4730fa](https://github.com/kikiutils/node-shared/commit/d4730fa))
- Remove default value for `randomString` length and add validation ([817b00f](https://github.com/kikiutils/node-shared/commit/817b00f))
- Move `extractFirstValue` to `general` file ([343ee68](https://github.com/kikiutils/node-shared/commit/343ee68))

### 📖 Documentation

- Update and clean up all function comments ([79881cf](https://github.com/kikiutils/node-shared/commit/79881cf))
- Update README and package description ([eba6bf2](https://github.com/kikiutils/node-shared/commit/eba6bf2))

### 🏡 Chore

- ⚠️ Remove `useHonoLogger` lib ([24e39a2](https://github.com/kikiutils/node-shared/commit/24e39a2))
- ⚠️ Remove `setReadonlyConstantToGlobalThis` utils ([6ff6cb9](https://github.com/kikiutils/node-shared/commit/6ff6cb9))
- ⚠️ Remove `axios` utils ([756fd3e](https://github.com/kikiutils/node-shared/commit/756fd3e))
- Format code ([4a808da](https://github.com/kikiutils/node-shared/commit/4a808da))
- Upgrade dependencies ([8beaf82](https://github.com/kikiutils/node-shared/commit/8beaf82))
- Set `hideAuthorEmail` arg in changelogen command ([1ab74e2](https://github.com/kikiutils/node-shared/commit/1ab74e2))
- Remove unused dependencies and clean up package description and keywords ([624596a](https://github.com/kikiutils/node-shared/commit/624596a))
- Format and lint code ([fd22a1f](https://github.com/kikiutils/node-shared/commit/fd22a1f))
- Remove `tslib` devDependencies ([4132f47](https://github.com/kikiutils/node-shared/commit/4132f47))

### ✅ Tests

- Update unit tests ([23c1d3e](https://github.com/kikiutils/node-shared/commit/23c1d3e))

#### ⚠️ Breaking Changes

- ⚠️ Remove `randomAlphabeticString` and `randomLowerCaseAlphabeticString`, then add `randomString` utils ([fe87907](https://github.com/kikiutils/node-shared/commit/fe87907))
- ⚠️ Rename `flattenToSingleValue` to `extractFirstValue` ([cd5ad41](https://github.com/kikiutils/node-shared/commit/cd5ad41))
- ⚠️ Rename `formatDateOrTimestamp` to `formatDate` ([089b408](https://github.com/kikiutils/node-shared/commit/089b408))
- ⚠️ Rename `calculateToPercentageString` to `toPercentageString` ([cf37e26](https://github.com/kikiutils/node-shared/commit/cf37e26))
- ⚠️ Rename `prettyNumberToString` to `toCompactNumberString` ([d4730fa](https://github.com/kikiutils/node-shared/commit/d4730fa))
- ⚠️ Remove `useHonoLogger` lib ([24e39a2](https://github.com/kikiutils/node-shared/commit/24e39a2))
- ⚠️ Remove `setReadonlyConstantToGlobalThis` utils ([6ff6cb9](https://github.com/kikiutils/node-shared/commit/6ff6cb9))
- ⚠️ Remove `axios` utils ([756fd3e](https://github.com/kikiutils/node-shared/commit/756fd3e))

### ❤️ Contributors

- kiki-kanri

## v6.0.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v6.0.0...v6.0.1)

### 🏡 Chore

- Update repository URL ([136c508](https://github.com/kikiutils/node-shared/commit/136c508))
- Upgrade dependencies ([071b573](https://github.com/kikiutils/node-shared/commit/071b573))

### ❤️ Contributors

- kiki-kanri

## v6.0.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v5.1.5...v6.0.0)

### 💅 Refactors

- ⚠️ Enforce camelCase naming for all variables, classes, methods, types, etc., ignoring abbreviations ([847b125](https://github.com/kikiutils/node-shared/commit/847b125))

### 🏡 Chore

- Upgrade dependencies and add `pnpm.onlyBuiltDependencies` setting to package.json ([bf9ca52](https://github.com/kikiutils/node-shared/commit/bf9ca52))

#### ⚠️ Breaking Changes

- ⚠️ Enforce camelCase naming for all variables, classes, methods, types, etc., ignoring abbreviations ([847b125](https://github.com/kikiutils/node-shared/commit/847b125))

### ❤️ Contributors

- kiki-kanri

## v5.1.5

[compare changes](https://github.com/kikiutils/node-shared/compare/v5.1.4...v5.1.5)

### 📦 Build

- Enable sourcemap output in build process ([379ba75](https://github.com/kikiutils/node-shared/commit/379ba75))

### 🏡 Chore

- Upgrade dependencies ([d0943fa](https://github.com/kikiutils/node-shared/commit/d0943fa))
- Modify pack file structure and update package.json.exports configuration ([4429859](https://github.com/kikiutils/node-shared/commit/4429859))

### ❤️ Contributors

- kiki-kanri

## v5.1.4

[compare changes](https://github.com/kikiutils/node-shared/compare/v5.1.3...v5.1.4)

### 💅 Refactors

- Change Url to URL ([844051b](https://github.com/kikiutils/node-shared/commit/844051b))
- Remove process import statement ([0209f3c](https://github.com/kikiutils/node-shared/commit/0209f3c))

### 🏡 Chore

- Upgrade dependencies ([125646f](https://github.com/kikiutils/node-shared/commit/125646f))
- Upgrade dependencies ([bfafc04](https://github.com/kikiutils/node-shared/commit/bfafc04))

### 🎨 Styles

- Format and lint all files ([8670067](https://github.com/kikiutils/node-shared/commit/8670067))

### ❤️ Contributors

- kiki-kanri

## v5.1.3

[compare changes](https://github.com/kikiutils/node-shared/compare/v5.1.2...v5.1.3)

### 🩹 Fixes

- Resolve logger issue in browser due to process.env import method ([5622de5](https://github.com/kikiutils/node-shared/commit/5622de5))

### 🏡 Chore

- Upgrade dependencies ([71e77cd](https://github.com/kikiutils/node-shared/commit/71e77cd))

### 🎨 Styles

- Format and lint codes ([62902ed](https://github.com/kikiutils/node-shared/commit/62902ed))

### ❤️ Contributors

- kiki-kanri

## v5.1.2

[compare changes](https://github.com/kikiutils/node-shared/compare/v5.1.1...v5.1.2)

### 💅 Refactors

- Simplify wrapper functions by removing async/await ([09af6a0](https://github.com/kikiutils/node-shared/commit/09af6a0))

### 🏡 Chore

- Replace Prettier with ESLint, add related files, and update VSCode settings ([ab526fe](https://github.com/kikiutils/node-shared/commit/ab526fe))
- Modify scripts in package.json ([0bd0a63](https://github.com/kikiutils/node-shared/commit/0bd0a63))
- Update eslint-config and format codes ([e56c18c](https://github.com/kikiutils/node-shared/commit/e56c18c))
- Upgrade dependencies ([38923a3](https://github.com/kikiutils/node-shared/commit/38923a3))

### 🎨 Styles

- Format and lint all files ([9ec40d6](https://github.com/kikiutils/node-shared/commit/9ec40d6))
- Change all indentation to 4 spaces ([f65d19a](https://github.com/kikiutils/node-shared/commit/f65d19a))

### ❤️ Contributors

- kiki-kanri

## v5.1.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v5.1.0...v5.1.1)

### 🏡 Chore

- Upgrade dependencies ([57c452c](https://github.com/kikiutils/node-shared/commit/57c452c))
- Add `tslib` to devDependencies ([f93d4cc](https://github.com/kikiutils/node-shared/commit/f93d4cc))

### ❤️ Contributors

- kiki-kanri

## v5.1.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v5.0.1...v5.1.0)

### 🚀 Enhancements

- Set value parameter type of setReadonlyConstantToGlobalThis as generic ([cbcf336](https://github.com/kikiutils/node-shared/commit/cbcf336))

### 🏡 Chore

- Update minimum Node.js version and version list in CI file ([d5d261a](https://github.com/kikiutils/node-shared/commit/d5d261a))
- Upgrade dependencies ([1f4659f](https://github.com/kikiutils/node-shared/commit/1f4659f))

### ❤️ Contributors

- kiki-kanri

## v5.0.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v5.0.0...v5.0.1)

### 📖 Documentation

- Add codecov badge to README ([b19566b](https://github.com/kikiutils/node-shared/commit/b19566b))

### 🏡 Chore

- Upgrade dependencies and remove tslib ([7923643](https://github.com/kikiutils/node-shared/commit/7923643))
- Modify tsconfig.json ([754d072](https://github.com/kikiutils/node-shared/commit/754d072))
- Upgrade dependencies and modify release script ([de51810](https://github.com/kikiutils/node-shared/commit/de51810))

### ✅ Tests

- Set timezone to UTC during tests ([637c47a](https://github.com/kikiutils/node-shared/commit/637c47a))
- Update datetime unit tests ([b2987e0](https://github.com/kikiutils/node-shared/commit/b2987e0))
- Add unit tests for number.ts and string.ts ([4ad7142](https://github.com/kikiutils/node-shared/commit/4ad7142))

### 🤖 CI

- Add new test CI configuration file ([84450b3](https://github.com/kikiutils/node-shared/commit/84450b3))

### ❤️ Contributors

- kiki-kanri

## v5.0.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v4.4.0...v5.0.0)

### Migration Notes

- Changed the "Sha" abbreviation in `cryptoMD5` related functions to uppercase ("SHA").
- The package will no longer install accompanying dependencies automatically. If you need to use related functionalities, you must manually install the corresponding dependencies.

### 🚀 Enhancements

- Add release script to package.json ([4541063](https://github.com/kikiutils/node-shared/commit/4541063))

### 🩹 Fixes

- Resolve issue with unquoted glob path in build script for specified imports ([4831bb6](https://github.com/kikiutils/node-shared/commit/4831bb6))

### 💅 Refactors

- ⚠️ Merge functions from object.ts into index.ts ([da29903](https://github.com/kikiutils/node-shared/commit/da29903))
- ⚠️ Change function shorthand names in crypto-hash.ts ([64dad0d](https://github.com/kikiutils/node-shared/commit/64dad0d))

### 📖 Documentation

- Update README ([c297a79](https://github.com/kikiutils/node-shared/commit/c297a79))

### 🏡 Chore

- Switch changelog generation package and upgrade dependencies ([a47afd6](https://github.com/kikiutils/node-shared/commit/a47afd6))
- ⚠️ Change all dependencies to devDependencies ([9f92be7](https://github.com/kikiutils/node-shared/commit/9f92be7))
- Update release script ([b13bdcd](https://github.com/kikiutils/node-shared/commit/b13bdcd))

### ✅ Tests

- Add unit tests for `setReadonlyConstantToGlobalThis` ([aafe978](https://github.com/kikiutils/node-shared/commit/aafe978))
- Modify unit tests ([ec85e0c](https://github.com/kikiutils/node-shared/commit/ec85e0c))

#### ⚠️ Breaking Changes

- ⚠️ Merge functions from object.ts into index.ts ([da29903](https://github.com/kikiutils/node-shared/commit/da29903))
- ⚠️ Change function shorthand names in crypto-hash.ts ([64dad0d](https://github.com/kikiutils/node-shared/commit/64dad0d))
- ⚠️ Change all dependencies to devDependencies ([9f92be7](https://github.com/kikiutils/node-shared/commit/9f92be7))

### ❤️ Contributors

- kiki-kanri

## v4.4.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v4.3.1...v4.4.0)

### 🚀 Enhancements

- Add `setReadonlyConstantToGlobalThis` function ([115c6b7](https://github.com/kikiutils/node-shared/commit/115c6b7))

### 🏡 Chore

- Upgrade dependencies ([7fdda21](https://github.com/kikiutils/node-shared/commit/7fdda21))

### ❤️ Contributors

- kiki-kanri

## v4.3.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v4.3.0...v4.3.1)

### 🩹 Fixes

- **hono:** Resolve issue with logger message handling ([bdb8d4d](https://github.com/kikiutils/node-shared/commit/bdb8d4d))

### ❤️ Contributors

- kiki-kanri

## v4.3.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v4.2.4...v4.3.0)

### 🚀 Enhancements

- Add `flattenToSingleValue` function ([89077cb](https://github.com/kikiutils/node-shared/commit/89077cb))

### 🏡 Chore

- Update script ([ca98dac](https://github.com/kikiutils/node-shared/commit/ca98dac))
- Upgrade dependencies ([4a3ac53](https://github.com/kikiutils/node-shared/commit/4a3ac53))
- Add index export to package.json exports ([e017218](https://github.com/kikiutils/node-shared/commit/e017218))
- Add tslib to devDependencies ([08fffce](https://github.com/kikiutils/node-shared/commit/08fffce))

### ✅ Tests

- Add unit tests for `flattenToSingleValue` function ([338c475](https://github.com/kikiutils/node-shared/commit/338c475))

### ❤️ Contributors

- kiki-kanri

## v4.2.4

[compare changes](https://github.com/kikiutils/node-shared/compare/v4.2.3...v4.2.4)

### 🏡 Chore

- Upgrade dependencies ([59f187b](https://github.com/kikiutils/node-shared/commit/59f187b))

### ❤️ Contributors

- kiki-kanri

## v4.2.3

[compare changes](https://github.com/kikiutils/node-shared/compare/v4.2.2...v4.2.3)

### 🩹 Fixes

- Handle mixed number and string enum values in `getEnumStringValues` ([57b6ae9](https://github.com/kikiutils/node-shared/commit/57b6ae9))

### 🏡 Chore

- Upgrade dependencies ([ba15c66](https://github.com/kikiutils/node-shared/commit/ba15c66))
- Add jest dependency and related files ([49f84e4](https://github.com/kikiutils/node-shared/commit/49f84e4))

### ✅ Tests

- Add test cases ([86ca8db](https://github.com/kikiutils/node-shared/commit/86ca8db))

### ❤️ Contributors

- kiki-kanri

## v4.2.2

[compare changes](https://github.com/kikiutils/node-shared/compare/v4.2.1...v4.2.2)

### 🩹 Fixes

- Prevent default value handling from overwriting non-null/undefined falsy values ([a7b9c6e](https://github.com/kikiutils/node-shared/commit/a7b9c6e))

### 🏡 Chore

- Upgrade dependencies ([4185969](https://github.com/kikiutils/node-shared/commit/4185969))

### ❤️ Contributors

- kiki-kanri

## v4.2.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v4.2.0...v4.2.1)

### 🩹 Fixes

- Correct options property name in getDateRangeFromDate ([e48375c](https://github.com/kikiutils/node-shared/commit/e48375c))

### ❤️ Contributors

- kiki-kanri

## v4.2.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v4.1.0...v4.2.0)

### 🚀 Enhancements

- Add `getDateRangeFromDate` function ([cf9d212](https://github.com/kikiutils/node-shared/commit/cf9d212))

### 📖 Documentation

- Update README ([8419a5e](https://github.com/kikiutils/node-shared/commit/8419a5e))

### 🏡 Chore

- Remove rollup files and dependencies and switch to builder build ([1aca08a](https://github.com/kikiutils/node-shared/commit/1aca08a))
- Upgrade dependencies ([37ecc2e](https://github.com/kikiutils/node-shared/commit/37ecc2e))

### ❤️ Contributors

- kiki-kanri

## v4.1.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v4.0.0...v4.1.0)

### 🚀 Enhancements

- Add named exports to consola and pino files ([131a03c](https://github.com/kikiutils/node-shared/commit/131a03c))

### ❤️ Contributors

- kiki-kanri

## v4.0.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v3.1.0...v4.0.0)

### 🚀 Enhancements

- Add consola logger and related files ([c2fb81c](https://github.com/kikiutils/node-shared/commit/c2fb81c))

### 💅 Refactors

- ⚠️ Rename request.ts to axios.ts ([f9179fd](https://github.com/kikiutils/node-shared/commit/f9179fd))
- ⚠️ Rename logger.ts to pino.ts ([2d3ec0e](https://github.com/kikiutils/node-shared/commit/2d3ec0e))

### 📖 Documentation

- Update comments for pino logger ([897570b](https://github.com/kikiutils/node-shared/commit/897570b))
- Update README and package.json ([b8025db](https://github.com/kikiutils/node-shared/commit/b8025db))

### 🏡 Chore

- Upgrade dependencies ([e8209f4](https://github.com/kikiutils/node-shared/commit/e8209f4))
- Remove type field from package.json ([ed68274](https://github.com/kikiutils/node-shared/commit/ed68274))
- Update rollup.config.ts and tsconfig.json ([f366dda](https://github.com/kikiutils/node-shared/commit/f366dda))
- ⚠️ Remove object.ts file ([9068d40](https://github.com/kikiutils/node-shared/commit/9068d40))

#### ⚠️ Breaking Changes

- ⚠️ Rename request.ts to axios.ts ([f9179fd](https://github.com/kikiutils/node-shared/commit/f9179fd))
- ⚠️ Rename logger.ts to pino.ts ([2d3ec0e](https://github.com/kikiutils/node-shared/commit/2d3ec0e))
- ⚠️ Remove object.ts file ([9068d40](https://github.com/kikiutils/node-shared/commit/9068d40))

### ❤️ Contributors

- kiki-kanri

## v3.1.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v3.0.1...v3.1.0)

### 🚀 Enhancements

- Add `cryptoMd5` and `cryptoMd5ToBuffer` functions ([10458b1](https://github.com/kikiutils/node-shared/commit/10458b1))

### 📖 Documentation

- Update README and keywords in package.json ([9d144eb](https://github.com/kikiutils/node-shared/commit/9d144eb))

### 🏡 Chore

- Update Rollup config ([195f323](https://github.com/kikiutils/node-shared/commit/195f323))

### ❤️ Contributors

- kiki-kanri

## v3.0.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v3.0.0...v3.0.1)

### 🏡 Chore

- Update Rollup config ([f516126](https://github.com/kikiutils/node-shared/commit/f516126))

### ❤️ Contributors

- kiki-kanri

## v3.0.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v2.0.0...v3.0.0)

### 💅 Refactors

- ⚠️ Remove named exports in logger file ([0a01d4a](https://github.com/kikiutils/node-shared/commit/0a01d4a))

### 📖 Documentation

- Update README and description in package.json ([8a24ff0](https://github.com/kikiutils/node-shared/commit/8a24ff0))

### 📦 Build

- Switch build process to Rollup ([0869dee](https://github.com/kikiutils/node-shared/commit/0869dee))

### 🏡 Chore

- Update .gitignore ([a5a97e4](https://github.com/kikiutils/node-shared/commit/a5a97e4))
- Upgrade dependencies ([ccf5f5c](https://github.com/kikiutils/node-shared/commit/ccf5f5c))
- Update exports in package.json ([d147783](https://github.com/kikiutils/node-shared/commit/d147783))

#### ⚠️ Breaking Changes

- ⚠️ Remove named exports in logger file ([0a01d4a](https://github.com/kikiutils/node-shared/commit/0a01d4a))

### ❤️ Contributors

- kiki-kanri

## v2.0.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v2.0.0-rc.4...v2.0.0)

### 🚀 Enhancements

- Add ksort function ([0f6571e](https://github.com/kikiutils/node-shared/commit/0f6571e))
- **number:** Add options parameter to `prettyNumberToString` function ([fd7374d](https://github.com/kikiutils/node-shared/commit/fd7374d))
- **hono:** Add generic type parameter to `useHonoLogger` function ([43a355b](https://github.com/kikiutils/node-shared/commit/43a355b))

### 💅 Refactors

- **number:** ⚠️ Rename `toPercentString` to `calculateToPercentageString` and rewrite calculations using decimal.js ([17a4053](https://github.com/kikiutils/node-shared/commit/17a4053))
- ⚠️ Move calculateToPercentageString to math.ts file ([e1686c2](https://github.com/kikiutils/node-shared/commit/e1686c2))

### 📖 Documentation

- Add comments and examples ([3e72bec](https://github.com/kikiutils/node-shared/commit/3e72bec))
- Update README and modify description field in package.json ([fcec53e](https://github.com/kikiutils/node-shared/commit/fcec53e))

### 🏡 Chore

- Upgrade dependencies ([646da01](https://github.com/kikiutils/node-shared/commit/646da01))

#### ⚠️ Breaking Changes

- **number:** ⚠️ Rename `toPercentString` to `calculateToPercentageString` and rewrite calculations using decimal.js ([17a4053](https://github.com/kikiutils/node-shared/commit/17a4053))
- ⚠️ Move calculateToPercentageString to math.ts file ([e1686c2](https://github.com/kikiutils/node-shared/commit/e1686c2))

### ❤️ Contributors

- kiki-kanri

## v2.0.0-rc.4

[compare changes](https://github.com/kikiutils/node-shared/compare/v2.0.0-rc.3...v2.0.0-rc.4)

### 🚀 Enhancements

- Add functions for SHA3 hashing with crypto ([089fc8e](https://github.com/kikiutils/node-shared/commit/089fc8e))
- Add Uint8Array as an input type for SHA3 related functions ([350907c](https://github.com/kikiutils/node-shared/commit/350907c))

### 🩹 Fixes

- Correct return type error in enum utils ([0ae2262](https://github.com/kikiutils/node-shared/commit/0ae2262))

### 🏡 Chore

- Upgrade dependencies ([49999da](https://github.com/kikiutils/node-shared/commit/49999da))

### ❤️ Contributors

- kiki-kanri

## v2.0.0-rc.3

[compare changes](https://github.com/kikiutils/node-shared/compare/v2.0.0-rc.2...v2.0.0-rc.3)

### 💅 Refactors

- Modify build and packaging process ([a248c8f](https://github.com/kikiutils/node-shared/commit/a248c8f))

### ❤️ Contributors

- kiki-kanri

## v2.0.0-rc.2

[compare changes](https://github.com/kikiutils/node-shared/compare/v2.0.0-rc.1...v2.0.0-rc.2)

### 🚀 Enhancements

- Add enum utils ([8c6f177](https://github.com/kikiutils/node-shared/commit/8c6f177))

### 🏡 Chore

- Upgrade dependencies ([8a10efb](https://github.com/kikiutils/node-shared/commit/8a10efb))

### ❤️ Contributors

- kiki-kanri

## v2.0.0-rc.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v2.0.0-rc.0...v2.0.0-rc.1)

### 🚀 Enhancements

- Add `useHonoLogger` utils ([7e7e829](https://github.com/kikiutils/node-shared/commit/7e7e829))

### 💅 Refactors

- Modify build and packaging process ([6253743](https://github.com/kikiutils/node-shared/commit/6253743))

### ❤️ Contributors

- kiki-kanri

## v2.0.0-rc.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v2.0.0-alpha.3...v2.0.0-rc.0)

### 🚀 Enhancements

- Copy README into dist folder during build ([bbefce5](https://github.com/kikiutils/node-shared/commit/bbefce5))
- Set pino logger level using env value ([23185fd](https://github.com/kikiutils/node-shared/commit/23185fd))

### 📖 Documentation

- Edit README ([66912af](https://github.com/kikiutils/node-shared/commit/66912af))

### 🏡 Chore

- Upgrade dependencies ([18bf489](https://github.com/kikiutils/node-shared/commit/18bf489))

### ❤️ Contributors

- kiki-kanri

## v2.0.0-alpha.3

[compare changes](https://github.com/kikiutils/node-shared/compare/v2.0.0-alpha.2...v2.0.0-alpha.3)

### 💅 Refactors

- Switch package to ESM and set 'type' to 'module' in package.json ([66f3ee3](https://github.com/kikiutils/node-shared/commit/66f3ee3))

### 🏡 Chore

- Rename script file and format tsc-multi.json ([dbbb34e](https://github.com/kikiutils/node-shared/commit/dbbb34e))
- Upgrade dependencies ([cdfd392](https://github.com/kikiutils/node-shared/commit/cdfd392))

### ❤️ Contributors

- kiki-kanri

## v2.0.0-alpha.2

[compare changes](https://github.com/kikiutils/node-shared/compare/v2.0.0-alpha.1...v2.0.0-alpha.2)

### 🚀 Enhancements

- Add cjs format to build output files ([3c9edaa](https://github.com/kikiutils/node-shared/commit/3c9edaa))

### 🏡 Chore

- Upgrade dependencies ([467cf12](https://github.com/kikiutils/node-shared/commit/467cf12))

### ❤️ Contributors

- kiki-kanri

## v2.0.0-alpha.1

[compare changes](https://github.com/kikiutils/node-shared/compare/v2.0.0-alpha.0...v2.0.0-alpha.1)

### 🚀 Enhancements

- Add exports configuration to package.json ([832d106](https://github.com/kikiutils/node-shared/commit/832d106))

### ❤️ Contributors

- kiki-kanri

## v2.0.0-alpha.0

[compare changes](https://github.com/kikiutils/node-shared/compare/v1.1.3...v2.0.0-alpha.0)

### BREAKING CHANGES

The module is completely rewritten.

Old features will be changed or removed.

Restricted to nodejs version 18 or above.

### 🚀 Enhancements

- Add files ([e7eca4c](https://github.com/kikiutils/node-shared/commit/e7eca4c))

### 💅 Refactors

- Change build process and set package.json 'type' field to 'module' ([e8a5101](https://github.com/kikiutils/node-shared/commit/e8a5101))

### ❤️ Contributors

- kiki-kanri
