# changed-modules-go

## 1.1.4

### Patch Changes

- [#1820](https://github.com/smartcontractkit/.github/pull/1820)
  [`2512f35`](https://github.com/smartcontractkit/.github/commit/2512f35f809d241709d9c411b8c9dc3ff7c79978)
  Thanks [@Tofel](https://github.com/Tofel)! - fix(deps): bump cross-spawn to
  7.1.2 for CVE-2026-137199 (GHSA-ghv9-86vm-4v8m)

## 1.1.3

### Patch Changes

- [#1729](https://github.com/smartcontractkit/.github/pull/1729)
  [`736128e`](https://github.com/smartcontractkit/.github/commit/736128e2900ec0359443a4eebf49350973cbdca8)
  Thanks [@paigeCLL](https://github.com/paigeCLL)! - fix(deps): bump undici to
  6.29.1 for CVE-2026-109869 (DX-5677)

## 1.1.2

### Patch Changes

- [#1671](https://github.com/smartcontractkit/.github/pull/1671)
  [`18995c9`](https://github.com/smartcontractkit/.github/commit/18995c9052322600144199b39a7ec932ae8cf3eb)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: update dependencies

## 1.1.1

### Patch Changes

- [#1664](https://github.com/smartcontractkit/.github/pull/1664)
  [`bd812a3`](https://github.com/smartcontractkit/.github/commit/bd812a3b3eb489716cc5bb27cd3146e65b410421)
  Thanks [@nolag](https://github.com/nolag)! - fix: only strip a literal "./"
  prefix when normalizing paths

  The prefix-stripping regex had an unescaped dot, so it matched any single
  character followed by a slash. A module under a single-character top-level
  directory, such as `x/config`, was reported as `config`, and consumers
  received a module directory no directory holds.

## 1.1.0

### Minor Changes

- [#1505](https://github.com/smartcontractkit/.github/pull/1505)
  [`866a6d3`](https://github.com/smartcontractkit/.github/commit/866a6d398c776fd4b30fb57d5b08804f4c7cb350)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: node24 and
  dependency updates

## 1.0.2

### Patch Changes

- [#1425](https://github.com/smartcontractkit/.github/pull/1425)
  [`82a65b6`](https://github.com/smartcontractkit/.github/commit/82a65b6a6f4f82214d5b6470097bc3a9ca711446)
  Thanks [@erikburt](https://github.com/erikburt)! - fix: context logging

## 1.0.1

### Patch Changes

- [#1367](https://github.com/smartcontractkit/.github/pull/1367)
  [`d8e63b5`](https://github.com/smartcontractkit/.github/commit/d8e63b56c4214dab558c7ec6af6e589d8c00a701)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: rebuild dist

## 1.0.0

### Major Changes

- [#1350](https://github.com/smartcontractkit/.github/pull/1350)
  [`b495a00`](https://github.com/smartcontractkit/.github/commit/b495a005fb003db32d68ffe5c1f872e46d0c5f87)
  Thanks [@erikburt](https://github.com/erikburt)! - initial release
