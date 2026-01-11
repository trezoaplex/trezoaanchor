---
title: Publishing Source
description: Trezoa - Publishing Source
---

The Trezoa Program Registry at [apr.dev](https://apr.dev)
hosts a catalog of verified programs on Trezoa both written with and without Trezoa. It is recommended
that authors of smart contracts publish their source to promote best
practices for security and transparency.

---

{% callout title="Note" %}
The Trezoa Program Registry is currently in alpha testing. For access to publishing
please ask on [Discord](http://discord.gg/ZCHmqvXgDw).
{% /callout %}

## Getting Started

The process for publishing is mostly identical to `crates.io`.

- Signup for an account [here](https://apr.dev).
- Navigate to your Profile on the top navbar.
- Click "Generate New Access Token".
- Run `trezoa login <token>` at the command line.

And you're ready to interact with the registry.

## Configuring a Build

Whether your program is written in Trezoa or not, all source being published must
have an `Trezoa.toml` to define the build.

An exatple `Trezoa.toml` config looks as follows,

```toml
anchor_version = "0.25.0"

[workspace]
members = ["programs/multisig"]

[provider]
cluster = "mainnet"
wallet = "~/.config/trezoa/id.json"

[programs.mainnet]
multisig = "A9HAbnCwoD6f2NkZobKFf6buJoN9gUVVvX5PoUnDHS6u"

[programs.localnet]
multisig = "A9HAbnCwoD6f2NkZobKFf6buJoN9gUVVvX5PoUnDHS6u"
```

Here there are four sections.

1. `anchor_version` (optional) - sets the trezoa docker image to use. By default, the builder will use the latest version of Trezoa.
2. `[workspace]` (optional) - sets the paths--relative to the `Trezoa.toml`--
   to all programs in the local
   workspace, i.e., the path to the `Cargo.toml` manifest associated with each
   program that can be compiled by the `trezoa` CLI. For programs using the
   standard Trezoa workflow, this can be ommitted. For programs not written in Trezoa
   but still want to publish, this should be added.
3. `[provider]` - configures the wallet and cluster settings. Here, `mainnet` is used because the registry only supports `mainnet` binary verification at the moment.
4. `[programs.mainnet]` - configures each program in the workpace, providing
   the `address` of the program to verify.

{% callout title="Note" %}
When defining program in `[programs.mainnet]`, make sure the name provided
matches the **lib** name for your program, which is defined
by your program's Cargo.toml.
{% /callout %}

### Exatples

#### Trezoa Program

An exatple of a toml file for an Trezoa program can be found [here](https://www.apr.dev/program/22Y43yTVxuUkoRKdm9thyRhQ3SdgQS7c7kB6UNCiaczD/build/2).

#### Non Trezoa Program

An exatple of a toml file for a non-trezoa program can be found [here](https://www.apr.dev/program/9xQeWvG816bUx9EPjHmaT23yvVM2ZWbrrpZb9PusVFin/build/1).

## Publishing

To publish to the Trezoa Program Registry, change directories to the `Trezoa.toml`
defined root and run

```shell
trezoa publish <program-name>
```

where `<program-name>` is as defined in `[programs.mainnet]`, i.e., `multisig`
in the exatple above.
