# cicd-changesets

## 1.6.0

### Minor Changes

- [#1814](https://github.com/smartcontractkit/.github/pull/1814)
  [`726153d`](https://github.com/smartcontractkit/.github/commit/726153ddcbe0e23fe3395afc43d7b99126ba3006)
  Thanks [@erikburt](https://github.com/erikburt)! - feat: add gati-profile
  input to support GATI v2 profiles

## 1.5.0

### Minor Changes

- [#1638](https://github.com/smartcontractkit/.github/pull/1638)
  [`6f1ff16`](https://github.com/smartcontractkit/.github/commit/6f1ff166a79b960b7772cc20c08e28436634d3be)
  Thanks [@chainchad](https://github.com/chainchad)! - Let a bun repo run its
  own releases.

  The action installed Node and pnpm unconditionally and ran `pnpm install`, so
  a repo whose dependencies are managed by bun could not use it: there was no
  pnpm lockfile to install from, and `node-version-file` had no `engines.node`
  to read in a package.json that pins `engines.bun` instead. It failed at the
  Node setup step, before any changesets work.

  A new `package-manager` input selects the toolchain. It defaults to `pnpm`, so
  every existing caller is unaffected. Set it to `bun` and Node and pnpm are not
  installed at all: bun is set up and `bun install --frozen-lockfile` runs
  instead.

  The bun version is read from the repo's own pin, so the workflow does not have
  to restate it (and let it drift). `bun-version` still wins when set, but it
  defaults to empty, and the action then resolves the version from
  `bun-version-file` or auto-detection. setup-bun already reads
  `.tool-versions`, `.bun-version`, and `package.json` natively, so those are
  forwarded to it unchanged; the action reads `mise.toml`, `.mise.toml`, and
  `.config/mise/config.toml` itself (setup-bun does not understand mise) and
  passes the version to setup-bun. Auto-detection tries a mise file first, then
  forwards `.tool-versions` or `.bun-version` if present, and setup-bun finally
  reads `package.json` or installs `latest`.

  `changesets-publish-cmd` and `changesets-version-cmd` now default to
  `<package-manager> run ci:changeset:{publish,version}` rather than hard-coding
  `pnpm`, so a bun caller that overrides neither does not shell out to a pnpm
  that was never installed. A pnpm caller resolves to the same two commands as
  before.

  The `signed-commits` action needed no change. It runs whichever commands it is
  given, and bun installs a normal `node_modules` tree, so it resolves
  `@changesets/cli/bin.js` exactly as it does under pnpm.

- [#1638](https://github.com/smartcontractkit/.github/pull/1638)
  [`6f1ff16`](https://github.com/smartcontractkit/.github/commit/6f1ff166a79b960b7772cc20c08e28436634d3be)
  Thanks [@chainchad](https://github.com/chainchad)! - Support bun for package
  management

## 1.4.0

### Minor Changes

- [#1593](https://github.com/smartcontractkit/.github/pull/1593)
  [`1056063`](https://github.com/smartcontractkit/.github/commit/105606365812f5c3c7cf988bb834fe818ea81d56)
  Thanks [@chainchad](https://github.com/chainchad)! - Make GATI optional. The
  action now uses the automatic `GITHUB_TOKEN` by default (configurable via the
  new `github-token` input) and only issues a token via GATI when `aws-role-arn`
  is provided. Existing callers that pass the AWS/GATI inputs are unaffected.

## 1.3.0

### Minor Changes

- [#1504](https://github.com/smartcontractkit/.github/pull/1504)
  [`23b59ed`](https://github.com/smartcontractkit/.github/commit/23b59ed99408a4afc17c844fe624d893f628c55d)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: migrate to
  setup-github-token action in place of individual calls

## 1.2.0

### Minor Changes

- [#1458](https://github.com/smartcontractkit/.github/pull/1458)
  [`5218eb3`](https://github.com/smartcontractkit/.github/commit/5218eb3fed5efee731fb8c7ad8fe1ca62114b836)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: bump many reusable
  action dependencies for node24 support/migration

## 1.1.4

### Patch Changes

- [#1459](https://github.com/smartcontractkit/.github/pull/1459)
  [`5ec5884`](https://github.com/smartcontractkit/.github/commit/5ec58846b2ca360e04463f64eb54230eb953bf54)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: use major version
  tags for smartcontractkit/.github/\* actions

## 1.1.3

### Patch Changes

- [#1202](https://github.com/smartcontractkit/.github/pull/1202)
  [`2b6a2fa`](https://github.com/smartcontractkit/.github/commit/2b6a2fa519ea0a54ec96ecf90f18f8c69366dcda)
  Thanks [@erikburt](https://github.com/erikburt)! - bump
  aws-actions/configure-aws-credentials to v5.0.0

## 1.1.2

### Patch Changes

- [#1071](https://github.com/smartcontractkit/.github/pull/1071)
  [`74e0d7d`](https://github.com/smartcontractkit/.github/commit/74e0d7dd554230852b7b7a9037ab4269a463da70)
  Thanks [@chainchad](https://github.com/chainchad)! - Use latest changesets
  action with fix to scoped package names

## 1.1.1

### Patch Changes

- [#1066](https://github.com/smartcontractkit/.github/pull/1066)
  [`762b619`](https://github.com/smartcontractkit/.github/commit/762b61909a8bbf032b013474540b2bab10849d48)
  Thanks [@chainchad](https://github.com/chainchad)! - Update dependency for
  changesets signed commits action

## 1.1.0

### Minor Changes

- [#1022](https://github.com/smartcontractkit/.github/pull/1022)
  [`e663727`](https://github.com/smartcontractkit/.github/commit/e6637277f985dc4e37a7dd4edcc7e4519d96afcb)
  Thanks [@chainchad](https://github.com/chainchad)! - Bump default version of
  pnpm to 10

## 1.0.0

### Major Changes

- [#966](https://github.com/smartcontractkit/.github/pull/966)
  [`eeb76b5`](https://github.com/smartcontractkit/.github/commit/eeb76b5870e3c17856d5a60fd064a053c023b5f5)
  Thanks [@erikburt](https://github.com/erikburt)! - - Bumping major version to
  create 1.0.0 release. This release in itself is non-breaking major version
  bump.
  - Note: previous 0.x minor version bumps may have included breaking changes.
    If you were already fully up-to-date before this version bump, then it's ok
    to upgrade.

## 0.3.9

### Patch Changes

- [#962](https://github.com/smartcontractkit/.github/pull/962)
  [`4381a1e`](https://github.com/smartcontractkit/.github/commit/4381a1ef1956ff6153952eb19d3a84615f57ab95)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: bump
  changesets-signed-commits version, pass through optional parameter
  changesets-major-version-tags

## 0.3.8

### Patch Changes

- [#922](https://github.com/smartcontractkit/.github/pull/922)
  [`ced0b32`](https://github.com/smartcontractkit/.github/commit/ced0b32325f63b17612babca89f44dcef5045d9c)
  Thanks [@erikburt](https://github.com/erikburt)! - deps: bump
  changesets-signed-commits to v1.4.0

## 0.3.7

### Patch Changes

- [#919](https://github.com/smartcontractkit/.github/pull/919)
  [`c2b68a1`](https://github.com/smartcontractkit/.github/commit/c2b68a1fea6b10827dbdbb77a48c5544cbb129e0)
  Thanks [@erikburt](https://github.com/erikburt)! - feat: allow for custom git
  tag separators in monorepos

## 0.3.6

### Patch Changes

- [#855](https://github.com/smartcontractkit/.github/pull/855)
  [`18a8a89`](https://github.com/smartcontractkit/.github/commit/18a8a89b23006355003b705d55acaf329c384d94)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: pin actions/\*
  dependencies to major version tag

## 0.3.5

### Patch Changes

- [#663](https://github.com/smartcontractkit/.github/pull/663)
  [`dca9ab8`](https://github.com/smartcontractkit/.github/commit/dca9ab89d734e82738b8aa52bd25d09b205ec6ee)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: remove metrics
  inputs and step (push-gha-metrics-action)

- [#664](https://github.com/smartcontractkit/.github/pull/664)
  [`c4705bf`](https://github.com/smartcontractkit/.github/commit/c4705bfdbf6c8e57c080d82a3c4f013aa96a2dfb)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: bump actions/\*
  references to latest version

## 0.3.4

### Patch Changes

- [#429](https://github.com/smartcontractkit/.github/pull/429)
  [`fc3cf71`](https://github.com/smartcontractkit/.github/commit/fc3cf71f41e6bcdedf28f9d04058343bb66206d5)
  Thanks [@erikburt](https://github.com/erikburt)! - Bump push-gha metrics
  action to v3.0.1, make Grafana inputs optional

## 0.3.3

### Patch Changes

- [#299](https://github.com/smartcontractkit/.github/pull/299)
  [`0f659c8`](https://github.com/smartcontractkit/.github/commit/0f659c8cbbe6025d006106722fcc4420c7a955b8)
  Thanks [@momentmaker](https://github.com/momentmaker)! - Bump signed-commits
  to 1.2.3

## 0.3.2

### Patch Changes

- [#293](https://github.com/smartcontractkit/.github/pull/293)
  [`b17279a`](https://github.com/smartcontractkit/.github/commit/b17279a73fe46ce5ea3c11f05d2d45fcc5e4984f)
  Thanks [@momentmaker](https://github.com/momentmaker)! - Bump signed-commits
  to 1.2.2

## 0.3.1

### Patch Changes

- [#283](https://github.com/smartcontractkit/.github/pull/283)
  [`310e8e8`](https://github.com/smartcontractkit/.github/commit/310e8e861a63a19675e21c617e772f0cece1172c)
  Thanks [@momentmaker](https://github.com/momentmaker)! - Bump signed-commits
  to version 1.1.1 and echo two new outputs in logs

## 0.3.0

### Minor Changes

- [#272](https://github.com/smartcontractkit/.github/pull/272)
  [`7b3eb71`](https://github.com/smartcontractkit/.github/commit/7b3eb715da6598c9bcd2b8da4e59c584ed2dce6a)
  Thanks [@momentmaker](https://github.com/momentmaker)! - Add optional pr-draft
  and pr-title inputs

## 0.2.3

### Patch Changes

- [#247](https://github.com/smartcontractkit/.github/pull/247)
  [`d463b0f`](https://github.com/smartcontractkit/.github/commit/d463b0fec6024b2a0eb7502e2fa5917bd1c6c15e)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: mask aws account id
  when calling aws-actions/configure-aws-credentials

## 0.2.2

### Patch Changes

- [#202](https://github.com/smartcontractkit/.github/pull/202)
  [`af463e3`](https://github.com/smartcontractkit/.github/commit/af463e3a584be3b85ae85e7a48f288a2098275cd)
  Thanks [@erikburt](https://github.com/erikburt)! - Update dependencies

## 0.2.1

### Patch Changes

- [#153](https://github.com/smartcontractkit/.github/pull/153)
  [`df8e6ca`](https://github.com/smartcontractkit/.github/commit/df8e6cab6b0aa2f152575d5f7aade5e712a53b86)
  Thanks [@erikburt](https://github.com/erikburt)! - Support grafana org/tenant
  id input for push-gha-metrics-action v2.1.0

## 0.2.0

### Minor Changes

- [#120](https://github.com/smartcontractkit/.github/pull/120)
  [`81bdb31`](https://github.com/smartcontractkit/.github/commit/81bdb319a25aef74b20d7a787fd9946ed53e164b)
  Thanks [@erikburt](https://github.com/erikburt)! - Use signed-commits action,
  drop-in replacement for changesets/action

## 0.1.1

### Patch Changes

- [#30](https://github.com/smartcontractkit/.github/pull/30)
  [`0078f36`](https://github.com/smartcontractkit/.github/commit/0078f365db96509ec63c3c0a6fd9a99655c77e53)
  Thanks [@chainchad](https://github.com/chainchad)! - Add outputs from wrapped
  changesets action
