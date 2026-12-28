# ci-test-go

## 1.4.0

### Minor Changes

- [#1837](https://github.com/smartcontractkit/.github/pull/1837)
  [`8e91408`](https://github.com/smartcontractkit/.github/commit/8e9140833a9c13b8c749e20f49e0c31089bf808a)
  Thanks [@erikburt](https://github.com/erikburt)! - feat: add `gati-profile`
  input to support GATI v2 profiles. Legacy GATI v1 AWS inputs remain supported
  and are ignored when `gati-profile` is set.

## 1.3.1

### Patch Changes

- [#1602](https://github.com/smartcontractkit/.github/pull/1602)
  [`54ca2dd`](https://github.com/smartcontractkit/.github/commit/54ca2ddc6a41e5c8d3d9e6a2b48a187d91635651)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: gha dependency bumps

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

## 1.1.1

### Patch Changes

- [#1459](https://github.com/smartcontractkit/.github/pull/1459)
  [`5ec5884`](https://github.com/smartcontractkit/.github/commit/5ec58846b2ca360e04463f64eb54230eb953bf54)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: use major version
  tags for smartcontractkit/.github/\* actions

## 1.1.0

### Minor Changes

- [#1221](https://github.com/smartcontractkit/.github/pull/1221)
  [`dfcba48`](https://github.com/smartcontractkit/.github/commit/dfcba48f05933158428bce867d790e3d5a9baa6b)
  Thanks [@kdihalas](https://github.com/kdihalas)! - update artifact name to
  support matrix strategy

## 1.0.1

### Patch Changes

- [#1202](https://github.com/smartcontractkit/.github/pull/1202)
  [`2b6a2fa`](https://github.com/smartcontractkit/.github/commit/2b6a2fa519ea0a54ec96ecf90f18f8c69366dcda)
  Thanks [@erikburt](https://github.com/erikburt)! - bump
  aws-actions/configure-aws-credentials to v5.0.0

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

## 0.3.5

### Patch Changes

- [#937](https://github.com/smartcontractkit/.github/pull/937)
  [`3112199`](https://github.com/smartcontractkit/.github/commit/31121997aa804f4dda61126eacd4dd99b46b6b4d)
  Thanks [@erikburt](https://github.com/erikburt)! - choref; update setup-golang
  to 0.3.2 (tj-actions/branch-names fix)

## 0.3.4

### Patch Changes

- [#872](https://github.com/smartcontractkit/.github/pull/872)
  [`1acefa2`](https://github.com/smartcontractkit/.github/commit/1acefa2515d25bd29307fe70447e194adbf00caf)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: bump setup-golang
  dependency to v0.3.1

## 0.3.3

### Patch Changes

- [#855](https://github.com/smartcontractkit/.github/pull/855)
  [`18a8a89`](https://github.com/smartcontractkit/.github/commit/18a8a89b23006355003b705d55acaf329c384d94)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: pin actions/\*
  dependencies to major version tag

## 0.3.2

### Patch Changes

- [#663](https://github.com/smartcontractkit/.github/pull/663)
  [`dca9ab8`](https://github.com/smartcontractkit/.github/commit/dca9ab89d734e82738b8aa52bd25d09b205ec6ee)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: remove metrics
  inputs and step (push-gha-metrics-action)

- [#664](https://github.com/smartcontractkit/.github/pull/664)
  [`c4705bf`](https://github.com/smartcontractkit/.github/commit/c4705bfdbf6c8e57c080d82a3c4f013aa96a2dfb)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: bump actions/\*
  references to latest version

## 0.3.1

### Patch Changes

- [#511](https://github.com/smartcontractkit/.github/pull/511)
  [`7f1e627`](https://github.com/smartcontractkit/.github/commit/7f1e6278e80a9e7885157bc53c3e4115973e11f8)
  Thanks [@njegosrailic](https://github.com/njegosrailic)! - Adding GORACE env
  var set to create separate files for race traces

## 0.3.0

### Minor Changes

- [#510](https://github.com/smartcontractkit/.github/pull/510)
  [`9f8fd75`](https://github.com/smartcontractkit/.github/commit/9f8fd754ecd89fe1569bf02e5aa4f188cc1a7008)
  Thanks [@njegosrailic](https://github.com/njegosrailic)! - Adding Run Go Tests
  with Race Detector step

## 0.2.0

### Minor Changes

- [#459](https://github.com/smartcontractkit/.github/pull/459)
  [`a58e85a`](https://github.com/smartcontractkit/.github/commit/a58e85ae381cc9baf0d88fe8d263bf8085ec3d0b)
  Thanks [@momentmaker](https://github.com/momentmaker)! - Update to use
  setup-golang composite action instead of setup-go action

## 0.1.5

### Patch Changes

- [#429](https://github.com/smartcontractkit/.github/pull/429)
  [`fc3cf71`](https://github.com/smartcontractkit/.github/commit/fc3cf71f41e6bcdedf28f9d04058343bb66206d5)
  Thanks [@erikburt](https://github.com/erikburt)! - Bump push-gha metrics
  action to v3.0.1, make Grafana inputs optional

## 0.1.4

### Patch Changes

- [#331](https://github.com/smartcontractkit/.github/pull/331)
  [`2ae6d39`](https://github.com/smartcontractkit/.github/commit/2ae6d3925d362939350477e45821e4c4d9335101)
  Thanks [@tateexon](https://github.com/tateexon)! - Add pipefail to go test
  call so any pipes to tee or other programs will still fail when go test fails

## 0.1.3

### Patch Changes

- [#247](https://github.com/smartcontractkit/.github/pull/247)
  [`d463b0f`](https://github.com/smartcontractkit/.github/commit/d463b0fec6024b2a0eb7502e2fa5917bd1c6c15e)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: mask aws account id
  when calling aws-actions/configure-aws-credentials

## 0.1.2

### Patch Changes

- [#202](https://github.com/smartcontractkit/.github/pull/202)
  [`af463e3`](https://github.com/smartcontractkit/.github/commit/af463e3a584be3b85ae85e7a48f288a2098275cd)
  Thanks [@erikburt](https://github.com/erikburt)! - Update dependencies

## 0.1.1

### Patch Changes

- [#153](https://github.com/smartcontractkit/.github/pull/153)
  [`df8e6ca`](https://github.com/smartcontractkit/.github/commit/df8e6cab6b0aa2f152575d5f7aade5e712a53b86)
  Thanks [@erikburt](https://github.com/erikburt)! - Support grafana org/tenant
  id input for push-gha-metrics-action v2.1.0
