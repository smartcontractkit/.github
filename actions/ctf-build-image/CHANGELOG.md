# ctf-build-image

## 1.11.0

### Minor Changes

- [#1837](https://github.com/smartcontractkit/.github/pull/1837)
  [`8e91408`](https://github.com/smartcontractkit/.github/commit/8e9140833a9c13b8c749e20f49e0c31089bf808a)
  Thanks [@erikburt](https://github.com/erikburt)! - feat: add `gati-profile`
  input to support GATI v2 profiles. Legacy GATI v1 AWS inputs remain supported
  and are ignored when `gati-profile` is set.

## 1.10.0

### Minor Changes

- [#1614](https://github.com/smartcontractkit/.github/pull/1614)
  [`e2e578e`](https://github.com/smartcontractkit/.github/commit/e2e578ea0e500f70bb3511671c656564315bf015)
  Thanks [@kalverra](https://github.com/kalverra)! - Persist BuildKit
  `RUN --mount=type=cache` dirs across runs by default. Automatically discovers
  cache mounts from the Dockerfile (matching on mount `id`) unless custom
  `cache-map` JSON is provided, and wraps buildkit-cache-dance in
  `actions/cache`.

## 1.9.0

### Minor Changes

- [#1608](https://github.com/smartcontractkit/.github/pull/1608)
  [`90a98cc`](https://github.com/smartcontractkit/.github/commit/90a98cc61569e7178adf8dfae1a894c67d97cc04)
  Thanks [@kalverra](https://github.com/kalverra)! - Adds buildkit-cache-dance
  to properly and persistently cache Docker build layers in CI

## 1.8.1

### Patch Changes

- [#1602](https://github.com/smartcontractkit/.github/pull/1602)
  [`54ca2dd`](https://github.com/smartcontractkit/.github/commit/54ca2ddc6a41e5c8d3d9e6a2b48a187d91635651)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: gha dependency bumps

## 1.8.0

### Minor Changes

- [#1495](https://github.com/smartcontractkit/.github/pull/1495)
  [`27a262d`](https://github.com/smartcontractkit/.github/commit/27a262d7f1486f53834457ddd187a476d4762604)
  Thanks [@kalverra](https://github.com/kalverra)! - Removes cache push on PR
  event

## 1.7.0

### Minor Changes

- [#1487](https://github.com/smartcontractkit/.github/pull/1487)
  [`e853abf`](https://github.com/smartcontractkit/.github/commit/e853abf95e88a8d1cc787ec14b00ac9ad70863e9)
  Thanks [@kalverra](https://github.com/kalverra)! - Adds inputs and tweaks
  docker caching strategy for better performance

## 1.6.0

### Minor Changes

- [#1484](https://github.com/smartcontractkit/.github/pull/1484)
  [`3315e6d`](https://github.com/smartcontractkit/.github/commit/3315e6d28f5f054239900d37fc048291e6f1b347)
  Thanks [@erikburt](https://github.com/erikburt)! - fix: rework docker caching
  setup

## 1.5.0

### Minor Changes

- [#1458](https://github.com/smartcontractkit/.github/pull/1458)
  [`5218eb3`](https://github.com/smartcontractkit/.github/commit/5218eb3fed5efee731fb8c7ad8fe1ca62114b836)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: bump many reusable
  action dependencies for node24 support/migration

## 1.4.1

### Patch Changes

- [#1459](https://github.com/smartcontractkit/.github/pull/1459)
  [`5ec5884`](https://github.com/smartcontractkit/.github/commit/5ec58846b2ca360e04463f64eb54230eb953bf54)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: use major version
  tags for smartcontractkit/.github/\* actions

## 1.4.0

### Minor Changes

- [#1376](https://github.com/smartcontractkit/.github/pull/1376)
  [`b7be49d`](https://github.com/smartcontractkit/.github/commit/b7be49d6f54ce0990354931ee1e4c8624f3f406e)
  Thanks [@chudilka1](https://github.com/chudilka1)! - #chore: Add freeing up
  space in the ctf-build-image action to avoid 'no space left on a device'
  errors

## 1.3.0

### Minor Changes

- [#1316](https://github.com/smartcontractkit/.github/pull/1316)
  [`61c6a8d`](https://github.com/smartcontractkit/.github/commit/61c6a8d174fcae10d436cc38c577f962396babbe)
  Thanks [@augustbleeds](https://github.com/augustbleeds)! - Include docker
  image digests in output

## 1.2.0

### Minor Changes

- [#1313](https://github.com/smartcontractkit/.github/pull/1313)
  [`0c19bf6`](https://github.com/smartcontractkit/.github/commit/0c19bf616bb44fe3c3a12ee82b6471c7a0121958)
  Thanks [@erikburt](https://github.com/erikburt)! - feat: add platform input -
  defaulting to linux/amd64

### Patch Changes

- [#1313](https://github.com/smartcontractkit/.github/pull/1313)
  [`0c19bf6`](https://github.com/smartcontractkit/.github/commit/0c19bf616bb44fe3c3a12ee82b6471c7a0121958)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: bump
  build-push-docker to v1

## 1.1.0

### Minor Changes

- [#1127](https://github.com/smartcontractkit/.github/pull/1127)
  [`80b7059`](https://github.com/smartcontractkit/.github/commit/80b70596aaf1d29f7aff3890381aabf35401fd75)
  Thanks [@erikburt](https://github.com/erikburt)! - fix: go-get-overrides
  input, and script

## 1.0.0

### Major Changes

- [#1107](https://github.com/smartcontractkit/.github/pull/1107)
  [`d7e9d58`](https://github.com/smartcontractkit/.github/commit/d7e9d58a2d9a0f18fa1d6c9e472e16f164e6178e)
  Thanks [@erikburt](https://github.com/erikburt)! - feat: refactor
  ctf-build-image - see readme for upgrade instructions

## 0.2.0

### Minor Changes

- [#1031](https://github.com/smartcontractkit/.github/pull/1031)
  [`e4fe212`](https://github.com/smartcontractkit/.github/commit/e4fe212cb1c8467bbe030cdd5bcd6640d82e9671)
  Thanks [@chainchad](https://github.com/chainchad)! - Update gitRef in plugins
  manifest file

## 0.1.3

### Patch Changes

- [#950](https://github.com/smartcontractkit/.github/pull/950)
  [`a2583b3`](https://github.com/smartcontractkit/.github/commit/a2583b3277d3be77bb2fbad7814b239cf2650c94)
  Thanks [@erikburt](https://github.com/erikburt)! - feat: install cosmos &
  starknet via docker build-args

## 0.1.2

### Patch Changes

- [#855](https://github.com/smartcontractkit/.github/pull/855)
  [`18a8a89`](https://github.com/smartcontractkit/.github/commit/18a8a89b23006355003b705d55acaf329c384d94)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: pin actions/\*
  dependencies to major version tag

## 0.1.1

### Patch Changes

- [#664](https://github.com/smartcontractkit/.github/pull/664)
  [`c4705bf`](https://github.com/smartcontractkit/.github/commit/c4705bfdbf6c8e57c080d82a3c4f013aa96a2dfb)
  Thanks [@erikburt](https://github.com/erikburt)! - chore: bump actions/\*
  references to latest version

## 0.1.0

### Minor Changes

- [#619](https://github.com/smartcontractkit/.github/pull/619)
  [`1a26fe3`](https://github.com/smartcontractkit/.github/commit/1a26fe378d7ebdc34ab1fe31ec4a6d1c376199f8)
  Thanks [@lukaszcl](https://github.com/lukaszcl)! - Add ctf-build-image action
