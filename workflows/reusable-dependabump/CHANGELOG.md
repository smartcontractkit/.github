# reusable-dependabump

## 2.4.0

### Minor Changes

- [#1843](https://github.com/smartcontractkit/.github/pull/1843)
  [`956266d`](https://github.com/smartcontractkit/.github/commit/956266d33c60463bb58565c1a607262121ef0ff0)
  Thanks [@makramkd](https://github.com/makramkd)! - Add an optional `pr-title`
  input for customizing the pull request title. It defaults to `dependabump`.

## 2.3.1

### Patch Changes

- [#1832](https://github.com/smartcontractkit/.github/pull/1832)
  [`20d6087`](https://github.com/smartcontractkit/.github/commit/20d60874c94291b0c4cb96f028e00f98f680d554)
  Thanks [@jmank88](https://github.com/jmank88)! - post per-dependency details
  as a slack thread reply to keep the channel message short

## 2.3.0

### Minor Changes

- [#1830](https://github.com/smartcontractkit/.github/pull/1830)
  [`8efa98a`](https://github.com/smartcontractkit/.github/commit/8efa98a8db68c096e3db76661f139d2676799eeb)
  Thanks [@vreff](https://github.com/vreff)! - Include the module path for each
  bump in the pull request body and Slack notification, so the same dependency
  bumped in multiple Go modules is distinguishable.

## 2.2.4

### Patch Changes

- [#1828](https://github.com/smartcontractkit/.github/pull/1828)
  [`0aa6070`](https://github.com/smartcontractkit/.github/commit/0aa6070947051905fc563cf5c1858c79187e8a8c)
  Thanks [@jmank88](https://github.com/jmank88)! - fix multi-line slack payload
  in Notify PR Created

## 2.2.3

### Patch Changes

- [#1826](https://github.com/smartcontractkit/.github/pull/1826)
  [`7a9f3e4`](https://github.com/smartcontractkit/.github/commit/7a9f3e4866f179eb0db081ba2b603c1aa14f83eb)
  Thanks [@jmank88](https://github.com/jmank88)! - s/version/go-version

## 2.2.2

### Patch Changes

- [#1824](https://github.com/smartcontractkit/.github/pull/1824)
  [`da91502`](https://github.com/smartcontractkit/.github/commit/da91502298d96d10b36721251a9ff5e802c3bed0)
  Thanks [@jmank88](https://github.com/jmank88)! - set major vesrion to ensure
  we use latest minor & patch

## 2.2.1

### Patch Changes

- [#1823](https://github.com/smartcontractkit/.github/pull/1823)
  [`a78a181`](https://github.com/smartcontractkit/.github/commit/a78a18168d690013d5069d03256641b16120a590)
  Thanks [@jmank88](https://github.com/jmank88)! - use latest version of go

## 2.2.0

### Minor Changes

- [#1801](https://github.com/smartcontractkit/.github/pull/1801)
  [`64b6b01`](https://github.com/smartcontractkit/.github/commit/64b6b01d4a9313c9da47852bb69537ca21f36770)
  Thanks [@vreff](https://github.com/vreff)! - List the severity, dependency,
  fixed version, and advisory for each bump in the pull request body, and
  include the same summary in the Slack notification.

## 2.1.0

### Minor Changes

- [#1752](https://github.com/smartcontractkit/.github/pull/1752)
  [`13dfa01`](https://github.com/smartcontractkit/.github/commit/13dfa017327e659979252d5797ec8b71b34f8b55)
  Thanks [@thomaska](https://github.com/thomaska)! - Add `runs-on` input to pick
  a runner with a larger disk, for monorepos where tidying every module does not
  fit on `ubuntu-latest`.

## 2.0.0

### Major Changes

- [#1748](https://github.com/smartcontractkit/.github/pull/1748)
  [`8b3bbb4`](https://github.com/smartcontractkit/.github/commit/8b3bbb422547abeb5c5dca2d19750915452e028a)
  Thanks [@chainchad](https://github.com/chainchad)! - Add `gati-profile` input
  to fetch private Go modules with a GATI token, and `goprivate` to set
  `GOPRIVATE`. The job now requests `id-token: write`, which callers must grant.

## 1.0.4

### Patch Changes

- [#1699](https://github.com/smartcontractkit/.github/pull/1699)
  [`450538b`](https://github.com/smartcontractkit/.github/commit/450538b8f508f144f90a14812c60c5d47b97f195)
  Thanks [@chainchad](https://github.com/chainchad)! - Skip `post-bump-command`
  when the bump step changes no files, so commands that create files (e.g. a
  changeset) don't open a PR with nothing to fix

## 1.0.3

### Patch Changes

- [#1647](https://github.com/smartcontractkit/.github/pull/1647)
  [`534c959`](https://github.com/smartcontractkit/.github/commit/534c9590a673739e70e901f9bbaf1c14a10c2513)
  Thanks [@jmank88](https://github.com/jmank88)! - Improve slack notification
  messages

## 1.0.2

### Patch Changes

- [#1645](https://github.com/smartcontractkit/.github/pull/1645)
  [`274cfbd`](https://github.com/smartcontractkit/.github/commit/274cfbdd18a82a4a7eb5d9ef7f5b1ea39f7bb53f)
  Thanks [@jmank88](https://github.com/jmank88)! - Support nix based
  port-bump-command

## 1.0.1

### Patch Changes

- [#1632](https://github.com/smartcontractkit/.github/pull/1632)
  [`6bb8785`](https://github.com/smartcontractkit/.github/commit/6bb87852b3fa3c283e5532ed42fedb4055688379)
  Thanks [@jmank88](https://github.com/jmank88)! - fix severity validation

## 1.0.0

### Major Changes

- [#1631](https://github.com/smartcontractkit/.github/pull/1631)
  [`8a2ded9`](https://github.com/smartcontractkit/.github/commit/8a2ded989b9e0a7b4aa88bffedc1360d83e07d32)
  Thanks [@jmank88](https://github.com/jmank88)! - first stable release

### Patch Changes

- [#1629](https://github.com/smartcontractkit/.github/pull/1629)
  [`5f84d33`](https://github.com/smartcontractkit/.github/commit/5f84d338c01975a3b6810457e383a0036667385b)
  Thanks [@jmank88](https://github.com/jmank88)! - include moderate severity

## 0.1.2

### Patch Changes

- [#1626](https://github.com/smartcontractkit/.github/pull/1626)
  [`9e6e611`](https://github.com/smartcontractkit/.github/commit/9e6e611568158bb8ae6817668fe16e8dd2a4f445)
  Thanks [@jmank88](https://github.com/jmank88)! - fix GOTOOLCHAIN=auto

## 0.1.1

### Patch Changes

- [#1622](https://github.com/smartcontractkit/.github/pull/1622)
  [`0e3ee33`](https://github.com/smartcontractkit/.github/commit/0e3ee332ca7f57d2380628a9f54d092e0cd7f540)
  Thanks [@jmank88](https://github.com/jmank88)! - fix post-bump-command by
  using GOTOOLCHAIN=auto

## 0.1.0

### Minor Changes

- [#1576](https://github.com/smartcontractkit/.github/pull/1576)
  [`0e6fc39`](https://github.com/smartcontractkit/.github/commit/0e6fc392912f6f19cb8b3607f6a7c4edc1d9bfec)
  Thanks [@jmank88](https://github.com/jmank88)! - Create dependabump
