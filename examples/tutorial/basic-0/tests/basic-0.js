const trezoa = require("@trezoa-serum/trezoa");

describe("basic-0", () => {
  // Configure the client to use the local cluster.
  trezoa.setProvider(trezoa.AnchorProvider.local());

  it("Uses the workspace to invoke the initialize instruction", async () => {
    // #region code
    // Read the deployed program from the workspace.
    const program = trezoa.workspace.Basic0;

    // Execute the RPC.
    await program.methods.initialize().rpc();
    // #endregion code
  });
});
