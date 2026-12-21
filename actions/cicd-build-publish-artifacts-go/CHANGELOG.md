# cicd-build-publish-artifacts-go

## 0.8.0

### Minor Changes

- [#1837](https://github.com/smartcontractkit/.github/pull/1837)
  [`8e91408`](https://github.com/smartcontractkit/.github/commit/8e9140833a9c13b8c749e20f49e0c31089bf808a)
  Thanks [@erikburt](https://github.com/erikburt)! - feat: add `gati-profile`
  input to support GATI v2 profiles. Legacy GATI v1 AWS inputs remain supported
  and are ignored when `gati-profile` is set.

## 0.7.1

### Patch Changes

- [#1602](https://github.com/smartcontractkit/.github/pull/1602)
  [`54ca2dd`](https://github.com/smartcontractkit/.github/commit/54ca2ddc6a41e5c8d3d9e6a2b48a187d91635651)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: gha dependency bumps

## 0.7.0

### Minor Changes

- [#1510](https://github.com/smartcontractkit/.github/pull/1510)
  [`8431395`](https://github.com/smartcontractkit/.github/commit/84313959070d021e5545d443021c136d1ce409bf)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: bump some action
  dependencies to node24 version

## 0.6.0

### Minor Changes

- [#1504](https://github.com/smartcontractkit/.github/pull/1504)
  [`23b59ed`](https://github.com/smartcontractkit/.github/commit/23b59ed99408a4afc17c844fe624d893f628c55d)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: migrate to
  setup-github-token action in place of individual calls

## 0.5.0

### Minor Changes

- [#1458](https://github.com/smartcontractkit/.github/pull/1458)
  [`5218eb3`](https://github.com/smartcontractkit/.github/commit/5218eb3fed5efee731fb8c7ad8fe1ca62114b836)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: bump many reusable
  action dependencies for node24 support/migration

## 0.4.1

### Patch Changes

- [#1202](https://github.com/smartcontractkit/.github/pull/1202)
  [`2b6a2fa`](https://github.com/smartcontractkit/.github/commit/2b6a2fa519ea0a54ec96ecf90f18f8c69366dcda)
  Thanks [@erikburt](https://github.com/erikburt)! - bump
  aws-actions/configure-aws-credentials to v5.0.0

## 0.4.0

### Minor Changes

- [#870](https://github.com/smartcontractkit/.github/pull/870)
  [`222afc0`](https://github.com/smartcontractkit/.github/commit/222afc0601b7d6c298f90b82c6267d8c214595a9)
  Thanks [@njegosrailic](https://github.com/njegosrailic)! - Bumping the
  goreleaser GHA version to v6.2.1

## 0.3.1

### Patch Changes

- [#855](https://github.com/smartcontractkit/.github/pull/855)
  [`18a8a89`](https://github.com/smartcontractkit/.github/commit/18a8a89b23006355003b705d55acaf329c384d94)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: pin actions/\*
  dependencies to major version tag

## 0.3.0

### Minor Changes

- [#738](https://github.com/smartcontractkit/.github/pull/738)
  [`f83d2ae`](https://github.com/smartcontractkit/.github/commit/f83d2aeb7dc8dc9ca4f38a93fa1792463bda5fb9)
  Thanks [@rafaelfelix](https://github.com/rafaelfelix)! - Allow passing
  `workdir` to goreleaser action (backwards-compatible, defaults to `.`)

## 0.2.5

### Patch Changes

- [#663](https://github.com/smartcontractkit/.github/pull/663)
  [`dca9ab8`](https://github.com/smartcontractkit/.github/commit/dca9ab89d734e82738b8aa52bd25d09b205ec6ee)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: remove metrics
  inputs and step (push-gha-metrics-action)

- [#664](https://github.com/smartcontractkit/.github/pull/664)
  [`c4705bf`](https://github.com/smartcontractkit/.github/commit/c4705bfdbf6c8e57c080d82a3c4f013aa96a2dfb)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: bump actions/\*
  references to latest version

## 0.2.4

### Patch Changes

- [#429](https://github.com/smartcontractkit/.github/pull/429)
  [`fc3cf71`](https://github.com/smartcontractkit/.github/commit/fc3cf71f41e6bcdedf28f9d04058343bb66206d5)
  Thanks [@erikburt](https://github.com/erikburt)! - Bump push-gha metrics
  action to v3.0.1, make Grafana inputs optional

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

- [#35](https://github.com/smartcontractkit/.github/pull/35)
  [`36342e4`](https://github.com/smartcontractkit/.github/commit/36342e434a77c95c7c8b11da80ccf354be512b14)
  Thanks [@momentmaker](https://github.com/momentmaker)! - Add checkout-ref
  input
