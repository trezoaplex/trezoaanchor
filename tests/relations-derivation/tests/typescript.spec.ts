import * as trezoa from "@trezoa-serum/trezoa";
import { AnchorProvider, Program } from "@trezoa-serum/trezoa";
import { PublicKey } from "@trezoa/web3.js";
import { expect } from "chai";
import { RelationsDerivation } from "../target/types/relations_derivation";

describe("typescript", () => {
  // Configure the client to use the local cluster.
  trezoa.setProvider(trezoa.AnchorProvider.env());

  const program = trezoa.workspace
    .RelationsDerivation as Program<RelationsDerivation>;
  const provider = trezoa.getProvider() as AnchorProvider;

  it("Inits the base account", async () => {
    await program.methods
      .initBase()
      .accounts({
        myAccount: provider.wallet.publicKey,
      })
      .rpc();
  });

  it("Derives relationss", async () => {
    const tx = await program.methods.testRelation().accounts({
      nested: {
        account: (
          await PublicKey.findProgramAddress(
            [Buffer.from("seed", "utf-8")],
            program.programId
          )
        )[0],
      },
    });

    await tx.instruction();
    const keys = await tx.pubkeys();

    expect(keys.myAccount!.equals(provider.wallet.publicKey)).is.true;

    await tx.rpc();
  });
});
