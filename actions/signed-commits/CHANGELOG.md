# changesets-signed-commits

## 1.9.7

### Patch Changes

- [#1741](https://github.com/smartcontractkit/.github/pull/1741)
  [`d97e3ec`](https://github.com/smartcontractkit/.github/commit/d97e3ec21795c3bc2774a5471278a92d2b91b964)
  Thanks [@chainchad](https://github.com/chainchad)! - Await repository setup in
  signed-commits version tests to remove a race that caused intermittent CI
  failures.

## 1.9.6

### Patch Changes

- [#1820](https://github.com/smartcontractkit/.github/pull/1820)
  [`2512f35`](https://github.com/smartcontractkit/.github/commit/2512f35f809d241709d9c411b8c9dc3ff7c79978)
  Thanks [@Tofel](https://github.com/Tofel)! - fix(deps): bump cross-spawn to
  7.1.2 for CVE-2026-137199 (GHSA-ghv9-86vm-4v8m)

## 1.9.5

### Patch Changes

- [#1803](https://github.com/smartcontractkit/.github/pull/1803)
  [`a4384f0`](https://github.com/smartcontractkit/.github/commit/a4384f01124febdc7312280d76b42b96b5e9d334)
  Thanks [@chainchad](https://github.com/chainchad)! - Namespace the test
  fixture packages as `@chainlink/*` so security scans stop flagging the bare
  `simple-project-pkg-*` names. No behavior change.

## 1.9.4

### Patch Changes

- [#1729](https://github.com/smartcontractkit/.github/pull/1729)
  [`736128e`](https://github.com/smartcontractkit/.github/commit/736128e2900ec0359443a4eebf49350973cbdca8)
  Thanks [@paigeCLL](https://github.com/paigeCLL)! - fix(deps): bump undici to
  6.29.1 for CVE-2026-109869 (DX-5677)

## 1.9.3

### Patch Changes

- [#1671](https://github.com/smartcontractkit/.github/pull/1671)
  [`18995c9`](https://github.com/smartcontractkit/.github/commit/18995c9052322600144199b39a7ec932ae8cf3eb)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: update dependencies

## 1.9.2

### Patch Changes

- [#1580](https://github.com/smartcontractkit/.github/pull/1580)
  [`28829c6`](https://github.com/smartcontractkit/.github/commit/28829c6c248feadf093542eace587d8722852297)
  Thanks [@pkcll](https://github.com/pkcll)! - Push Changesets release tags one
  at a time instead of `git push origin --tags`. GitHub suppresses push webhooks
  when more than three tags are pushed at once, which prevented tag-triggered
  service CI from running on multi-package releases.

## 1.9.1

### Patch Changes

- [#1522](https://github.com/smartcontractkit/.github/pull/1522)
  [`7097fed`](https://github.com/smartcontractkit/.github/commit/7097fed9cef826fab840b93e5a80f21ca2f03bad)
  Thanks [@erikburt](https://github.com/erikburt)! - fix: actually bump runtime
  from node20 to node24

## 1.9.0

### Minor Changes

- [#1505](https://github.com/smartcontractkit/.github/pull/1505)
  [`866a6d3`](https://github.com/smartcontractkit/.github/commit/866a6d398c776fd4b30fb57d5b08804f4c7cb350)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: node24 and
  dependency updates

## 1.8.0

### Minor Changes

- [#1455](https://github.com/smartcontractkit/.github/pull/1455)
  [`2bdc12e`](https://github.com/smartcontractkit/.github/commit/2bdc12ef128524ab707543bc0814b6d9af36dfc0)
  Thanks [@erikburt](https://github.com/erikburt)! - fix: stop trying to create
  gh releases for already pre-existing releases

## 1.7.3

### Patch Changes

- [#1367](https://github.com/smartcontractkit/.github/pull/1367)
  [`d8e63b5`](https://github.com/smartcontractkit/.github/commit/d8e63b56c4214dab558c7ec6af6e589d8c00a701)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: rebuild dist

## 1.7.2

### Patch Changes

- [#1157](https://github.com/smartcontractkit/.github/pull/1157)
  [`521bc44`](https://github.com/smartcontractkit/.github/commit/521bc449ab3e07be22d841146de0e75a81c7ee38)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: bump depedency
  @octokit/plugin-throttling

## 1.7.1

### Patch Changes

- [#1042](https://github.com/smartcontractkit/.github/pull/1042)
  [`29c7cf2`](https://github.com/smartcontractkit/.github/commit/29c7cf2f07b2280c7ca2e04883b2b32b5d0d9972)
  Thanks [@chainchad](https://github.com/chainchad)! - Update to patched version
  of vitest

## 1.7.0

### Minor Changes

- [#1069](https://github.com/smartcontractkit/.github/pull/1069)
  [`5dbee42`](https://github.com/smartcontractkit/.github/commit/5dbee425073faf71d4aaad45e43a436d9498db92)
  Thanks [@chainchad](https://github.com/chainchad)! - Support scoped name
  package git tags

## 1.6.0

### Minor Changes

- [#1059](https://github.com/smartcontractkit/.github/pull/1059)
  [`53922da`](https://github.com/smartcontractkit/.github/commit/53922da1e74d5047320d49bd4ab584ed4a7f78cf)
  Thanks [@chainchad](https://github.com/chainchad)! - Support a designated root
  package to use a git tag without package name prefix

## 1.5.0

### Minor Changes

- [#930](https://github.com/smartcontractkit/.github/pull/930)
  [`bd234dd`](https://github.com/smartcontractkit/.github/commit/bd234dd67841664df423d72cffad5be8406c97a5)
  Thanks [@erikburt](https://github.com/erikburt)! - feat: support adding
  mutable major version tags during releases

### Patch Changes

- [#961](https://github.com/smartcontractkit/.github/pull/961)
  [`b5e9e77`](https://github.com/smartcontractkit/.github/commit/b5e9e773ff620507a60f2c1d0621087b8258d871)
  Thanks [@erikburt](https://github.com/erikburt)! - feat: support /v tag
  separator

## 1.4.0

### Minor Changes

- [#919](https://github.com/smartcontractkit/.github/pull/919)
  [`c2b68a1`](https://github.com/smartcontractkit/.github/commit/c2b68a1fea6b10827dbdbb77a48c5544cbb129e0)
  Thanks [@erikburt](https://github.com/erikburt)! - feat: allow for custom git
  tag separators in monorepos

## 1.3.0

### Minor Changes

- [#517](https://github.com/smartcontractkit/.github/pull/517)
  [`77ab525`](https://github.com/smartcontractkit/.github/commit/77ab5252dac0156b5f62236f8d1d92c99c6fa091)
  Thanks [@erikburt](https://github.com/erikburt)! - bug fix: split commits by
  monorepo package path due to github gql server errors for large payloads

## 1.2.4

### Patch Changes

- [#440](https://github.com/smartcontractkit/.github/pull/440)
  [`30085a1`](https://github.com/smartcontractkit/.github/commit/30085a1fa888c180e72d208b0436426f128fa394)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: update dependencies

## 1.2.3

### Patch Changes

- [#297](https://github.com/smartcontractkit/.github/pull/297)
  [`ed4958c`](https://github.com/smartcontractkit/.github/commit/ed4958cc823b01f590e5e8682abc061cb6308091)
  Thanks [@momentmaker](https://github.com/momentmaker)! - Fix changelog url
  link with changeset-release prefix

## 1.2.2

### Patch Changes

- [#291](https://github.com/smartcontractkit/.github/pull/291)
  [`6baa543`](https://github.com/smartcontractkit/.github/commit/6baa54368455b3c057cd3b2324732446b1599400)
  Thanks [@momentmaker](https://github.com/momentmaker)! - Fix changelog url
  link format

## 1.2.1

### Patch Changes

- [#289](https://github.com/smartcontractkit/.github/pull/289)
  [`f7e71fd`](https://github.com/smartcontractkit/.github/commit/f7e71fd0fbd1fbaa52587fb9f5bc0da49e31a80e)
  Thanks [@momentmaker](https://github.com/momentmaker)! - Update index.js in
  dist

## 1.2.0

### Minor Changes

- [#286](https://github.com/smartcontractkit/.github/pull/286)
  [`665411f`](https://github.com/smartcontractkit/.github/commit/665411f1dfa9c8632ea4f23c95204220ed4c1734)
  Thanks [@momentmaker](https://github.com/momentmaker)! - Add changelog file
  url link if PR body text exceeds max characters

## 1.1.1

### Patch Changes

- [#281](https://github.com/smartcontractkit/.github/pull/281)
  [`14de643`](https://github.com/smartcontractkit/.github/commit/14de643bc28679980af4ba00d11d2b1ba200fe9f)
  Thanks [@momentmaker](https://github.com/momentmaker)! - Fixes upsert existing
  PR with draft mode option

## 1.1.0

### Minor Changes

- [#269](https://github.com/smartcontractkit/.github/pull/269)
  [`7748941`](https://github.com/smartcontractkit/.github/commit/7748941d7635c260065b19b29b5ef819adb6c85c)
  Thanks [@momentmaker](https://github.com/momentmaker)! - Add optional prDraft
  input

## 1.0.2

### Patch Changes

- [#134](https://github.com/smartcontractkit/.github/pull/134)
  [`f70154e`](https://github.com/smartcontractkit/.github/commit/f70154ec1f176cc6df08878c0064501882a455f5)
  Thanks [@erikburt](https://github.com/erikburt)! - fix: crash when no local
  tags exist

## 1.0.1

### Patch Changes

- [#118](https://github.com/smartcontractkit/.github/pull/118)
  [`6a40625`](https://github.com/smartcontractkit/.github/commit/6a40625c95e670bf891d296ab004eb35575f1cdf)
  Thanks [@erikburt](https://github.com/erikburt)! - rename in package.json for
  consistency

## 1.0.0

### Major Changes

- [#64](https://github.com/smartcontractkit/.github/pull/64)
  [`e4f987f`](https://github.com/smartcontractkit/.github/commit/e4f987fe4347b3245e1db2be6383af6e741d6230)
  Thanks [@HenryNguyen5](https://github.com/HenryNguyen5)! - Support signed
  commits and tags
