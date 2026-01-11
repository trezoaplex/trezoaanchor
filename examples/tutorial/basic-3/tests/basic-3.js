const assert = require("assert");
const trezoa = require("@trezoa-serum/trezoa");
const { SystemProgram } = trezoa.web3;

describe("basic-3", () => {
  const provider = trezoa.AnchorProvider.local();

  // Configure the client to use the local cluster.
  trezoa.setProvider(provider);

  it("Performs CPI from puppet master to puppet", async () => {
    const puppetMaster = trezoa.workspace.PuppetMaster;
    const puppet = trezoa.workspace.Puppet;

    // Initialize a new puppet account.
    const newPuppetAccount = trezoa.web3.Keypair.generate();
    const tx = await puppet.methods
      .initialize()
      .accounts({
        puppet: newPuppetAccount.publicKey,
        user: provider.wallet.publicKey,
        systemProgram: SystemProgram.programId,
      })
      .signers([newPuppetAccount])
      .rpc();

    // Invoke the puppet master to perform a CPI to the puppet.
    await puppetMaster.methods
      .pullStrings(new trezoa.BN(111))
      .accounts({
        puppet: newPuppetAccount.publicKey,
        puppetProgram: puppet.programId,
      })
      .rpc();

    // Check the state updated.
    puppetAccount = await puppet.account.data.fetch(newPuppetAccount.publicKey);
    assert.ok(puppetAccount.data.eq(new trezoa.BN(111)));
  });
});
