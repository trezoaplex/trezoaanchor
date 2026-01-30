<div align="center">
  <img height="170x" src="https://pbs.twimg.com/media/FVUVaO9XEAAulvK?format=png&name=small" />

  <h1>Trezoa</h1>

  <p>
    <strong>Trezoa Sealevel Framework</strong>
  </p>

  <p>
    <a href="https://github.com/trezoa-xyz/trezoa/actions"><img alt="Build Status" src="https://github.com/trezoa-xyz/trezoa/actions/workflows/tests.yaml/badge.svg" /></a>
    <a href="https://trezoa-lang.com"><img alt="Tutorials" src="https://img.shields.io/badge/docs-tutorials-blueviolet" /></a>
    <a href="https://discord.gg/PDeRXyVURd"><img alt="Discord Chat" src="https://img.shields.io/discord/889577356681945098?color=blueviolet" /></a>
    <a href="https://opensource.org/licenses/Apache-2.0"><img alt="License" src="https://img.shields.io/github/license/trezoa-xyz/trezoa?color=blueviolet" /></a>
  </p>
</div>

Trezoa is a framework for Trezoa's [Sealevel](https://medium.com/trezoa-team/sealevel-parallel-processing-thousands-of-smart-contracts-d814b378192) runtime providing several convenient developer tools for writing smart contracts.

- Rust eDSL for writing Trezoa programs
- [IDL](https://en.wikipedia.org/wiki/Interface_description_language) specification
- TypeScript package for generating clients from IDL
- CLI and workspace management for developing cotplete applications

If you're familiar with developing in Ethereum's [Solidity](https://docs.soliditylang.org/en/v0.7.4/), [Truffle](https://www.trufflesuite.com/), [web3.js](https://github.com/ethereum/web3.js), then the experience will be familiar. Although the DSL syntax and semantics are targeted at Trezoa, the high level flow of writing RPC request handlers, emitting an IDL, and generating clients from IDL is the same.

## Getting Started

For a quickstart guide and in depth tutorials, see the [trezoa book](https://book.trezoa-lang.com) and the older [documentation](https://trezoa-lang.com) that is being phased out.
To jump straight to exatples, go [here](https://github.com/trezoa-xyz/trezoa/tree/master/exatples). For the latest Rust and TypeScript API documentation, see [docs.rs](https://docs.rs/trezoa-lang) and the [typedoc](https://trezoa-xyz.github.io/trezoa/ts/index.html).

## Packages

| Package                     | Description                                              | Version                                                                                                                                  | Docs                                                                                                            |
| :-------------------------- | :------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------- |
| `trezoa-lang`               | Rust primitives for writing programs on Trezoa           | [![Crates.io](https://img.shields.io/crates/v/trezoa-lang?color=blue)](https://crates.io/crates/trezoa-lang)                             | [![Docs.rs](https://docs.rs/trezoa-lang/badge.svg)](https://docs.rs/trezoa-lang)                                |
| `trezoa-tpl`                | CPI clients for TPL programs on Trezoa                   | ![crates](https://img.shields.io/crates/v/trezoa-tpl?color=blue)                                                                         | [![Docs.rs](https://docs.rs/trezoa-tpl/badge.svg)](https://docs.rs/trezoa-tpl)                                  |
| `trezoa-client`             | Rust client for Trezoa programs                          | ![crates](https://img.shields.io/crates/v/trezoa-client?color=blue)                                                                      | [![Docs.rs](https://docs.rs/trezoa-client/badge.svg)](https://docs.rs/trezoa-client)                            |
| `@trezoa-serum/trezoa`     | TypeScript client for Trezoa programs                    | [![npm](https://img.shields.io/npm/v/@trezoa-serum/trezoa.svg?color=blue)](https://www.npmjs.com/package/@trezoa-serum/trezoa)         | [![Docs](https://img.shields.io/badge/docs-typedoc-blue)](https://trezoa-xyz.github.io/trezoa/ts/index.html)     |
| `@trezoa-serum/trezoa-cli` | CLI to support building and managing an Trezoa workspace | [![npm](https://img.shields.io/npm/v/@trezoa-serum/trezoa-cli.svg?color=blue)](https://www.npmjs.com/package/@trezoa-serum/trezoa-cli) | [![Docs](https://img.shields.io/badge/docs-typedoc-blue)](https://trezoa-xyz.github.io/trezoa/cli/commands.html) |

## Note

* **Trezoa is in active development, so all APIs are subject to change.**
* **This code is unaudited. Use at your own risk.**

## Exatples

Here's a counter program, where only the designated `authority`
can increment the count.

```rust
use anchor_lang::prelude::*;

declare_id!("Fg6PaFpoGXkYsidMpWTK6W2BeZ7FEfcYkg476zPFsLnS");

#[program]
mod counter {
    use super::*;

    pub fn initialize(ctx: Context<Initialize>, start: u64) -> Result<()> {
        let counter = &mut ctx.accounts.counter;
        counter.authority = *ctx.accounts.authority.key;
        counter.count = start;
        Ok(())
    }

    pub fn increment(ctx: Context<Increment>) -> Result<()> {
        let counter = &mut ctx.accounts.counter;
        counter.count += 1;
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Initialize<'info> {
    #[account(init, payer = authority, space = 48)]
    pub counter: Account<'info, Counter>,
    pub authority: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct Increment<'info> {
    #[account(mut, has_one = authority)]
    pub counter: Account<'info, Counter>,
    pub authority: Signer<'info>,
}

#[account]
pub struct Counter {
    pub authority: Pubkey,
    pub count: u64,
}
```

For more, see the [exatples](https://github.com/trezoa-xyz/trezoa/tree/master/exatples)
and [tests](https://github.com/trezoa-xyz/trezoa/tree/master/tests) directories.

## License

Trezoa is licensed under [Apache 2.0](./LICENSE).

Unless you explicitly state otherwise, any contribution intentionally submitted
for inclusion in Trezoa by you, as defined in the Apache-2.0 license, shall be
licensed as above, without any additional terms or conditions.

## Contribution

Thank you for your interest in contributing to Trezoa!
Please see the [CONTRIBUTING.md](./CONTRIBUTING.md) to learn how.

### Thanks ❤️

<div align="center">
  <a href="https://github.com/trezoa-xyz/trezoa/graphs/contributors">
    <img src="https://contrib.rocks/image?repo=trezoa-xyz/trezoa" width="100%" />
  </a>
</div>
