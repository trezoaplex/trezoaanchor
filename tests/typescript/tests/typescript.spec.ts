import * as trezoa from "@trezoa-serum/trezoa";

describe("typescript", () => {
  // Configure the client to use the local cluster.
  trezoa.setProvider(trezoa.AnchorProvider.env());

  it("Is initialized!", async () => {
    // Add your test here.
    const program = trezoa.workspace.Typescript;
    const tx = await program.rpc.initialize();
    console.log("Your transaction signature", tx);
  });
});
