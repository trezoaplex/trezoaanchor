import * as trezoa from "@trezoa-serum/trezoa";
import { Program } from "@trezoa-serum/trezoa";
import { assert } from "chai";
import { MultipleSuitesRunSingle } from "../../target/types/multiple_suites_run_single";

describe("multiple-suites-run-single", () => {
  // Configure the client to use the local cluster.
  trezoa.setProvider(trezoa.AnchorProvider.env());

  const program = trezoa.workspace
    .MultipleSuitesRunSingle as Program<MultipleSuitesRunSingle>;

  it("Is initialized!", async () => {
    const tx = await program.methods.initialize().rpc();
    console.log("Your transaction signature", tx);
  });
});
