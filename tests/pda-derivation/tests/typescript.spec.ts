import * as trezoa from "@trezoa-serum/trezoa";
import BN from "bn.js";
import { Keypair } from "@trezoa/web3.js";
import { findProgramAddressSync } from "@trezoa-serum/trezoa/dist/cjs/utils/pubkey";
import { Program } from "@trezoa-serum/trezoa";
import { PdaDerivation } from "../target/types/pda_derivation";
import { expect } from "chai";
const encode = trezoa.utils.bytes.utf8.encode;

describe("typescript", () => {
  // Configure the client to use the local cluster.
  trezoa.setProvider(trezoa.AnchorProvider.env());

  const program = trezoa.workspace.PdaDerivation as Program<PdaDerivation>;
  const base = Keypair.generate();
  const dataKey = Keypair.generate();
  const data = new BN(1);
  const another = Keypair.generate();
  const anotherData = new BN(2);
  const seedA = 4;

  it("Inits the base account", async () => {
    await program.methods
      .initBase(data, dataKey.publicKey)
      .accounts({
        base: base.publicKey,
      })
      .signers([base])
      .rpc();

    await program.methods
      .initAnother(anotherData)
      .accounts({
        base: another.publicKey,
      })
      .signers([another])
      .rpc();
  });

  it("Inits the derived accounts", async () => {
    const MY_SEED = "hi";
    const MY_SEED_STR = "hi";
    const MY_SEED_U8 = 1;
    const MY_SEED_U32 = 2;
    const MY_SEED_U64 = 3;
    const expectedPDAKey = findProgramAddressSync(
      [
        Buffer.from([seedA]),
        encode("another-seed"),
        encode("test"),
        base.publicKey.toBuffer(),
        base.publicKey.toBuffer(),
        encode(MY_SEED),
        encode(MY_SEED_STR),
        Buffer.from([MY_SEED_U8]),
        new trezoa.BN(MY_SEED_U32).toArrayLike(Buffer, "le", 4),
        new trezoa.BN(MY_SEED_U64).toArrayLike(Buffer, "le", 8),
        new trezoa.BN(data).toArrayLike(Buffer, "le", 8),
        dataKey.publicKey.toBuffer(),
        new trezoa.BN(anotherData).toArrayLike(Buffer, "le", 8),
      ],
      program.programId
    )[0];

    const tx = program.methods.initMyAccount(seedA).accounts({
      base: base.publicKey,
      base2: base.publicKey,
      anotherBase: another.publicKey,
    });

    const keys = await tx.pubkeys();
    expect(keys.account!.equals(expectedPDAKey)).is.true;

    await tx.rpc();

    const actualData = (await program.account.myAccount.fetch(expectedPDAKey))
      .data;
    expect(actualData.toNumber()).is.equal(1337);
  });

  it("should allow custom resolvers", async () => {
    let called = false;
    const customProgram = new Program<PdaDerivation>(
      program.idl,
      program.programId,
      program.provider,
      program.coder,
      (instruction) => {
        if (instruction.name === "initMyAccount") {
          return async ({ accounts }) => {
            called = true;
            return { accounts, resolved: 0 };
          };
        }
      }
    );
    await customProgram.methods
      .initMyAccount(seedA)
      .accounts({
        base: base.publicKey,
        base2: base.publicKey,
        anotherBase: another.publicKey,
      })
      .pubkeys();

    expect(called).is.true;
  });
});
