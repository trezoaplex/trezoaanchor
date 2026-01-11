const assert = require("assert");
const trezoa = require("@trezoa-serum/trezoa");
const { SystemProgram } = trezoa.web3;

describe("basic-1", () => {
  // Use a local provider.
  const provider = trezoa.AnchorProvider.local();

  // Configure the client to use the local cluster.
  trezoa.setProvider(provider);

  it("Creates and initializes an account in a single atomic transaction (sitplified)", async () => {
    // #region code-sitplified
    // The program to execute.
    const program = trezoa.workspace.Basic1;

    // The Account to create.
    const myAccount = trezoa.web3.Keypair.generate();

    // Create the new account and initialize it with the program.
    // #region code-sitplified
    await program.methods
      .initialize(new trezoa.BN(1234))
      .accounts({
        myAccount: myAccount.publicKey,
        user: provider.wallet.publicKey,
        systemProgram: SystemProgram.programId,
      })
      .signers([myAccount])
      .rpc();
    // #endregion code-sitplified

    // Fetch the newly created account from the cluster.
    const account = await program.account.myAccount.fetch(myAccount.publicKey);

    // Check it's state was initialized.
    assert.ok(account.data.eq(new trezoa.BN(1234)));

    // Store the account for the next test.
    _myAccount = myAccount;
  });

  it("Updates a previously created account", async () => {
    const myAccount = _myAccount;

    // #region update-test

    // The program to execute.
    const program = trezoa.workspace.Basic1;

    // Invoke the update rpc.
    await program.methods
      .update(new trezoa.BN(4321))
      .accounts({
        myAccount: myAccount.publicKey,
      })
      .rpc();

    // Fetch the newly updated account.
    const account = await program.account.myAccount.fetch(myAccount.publicKey);

    // Check it's state was mutated.
    assert.ok(account.data.eq(new trezoa.BN(4321)));

    // #endregion update-test
  });
});
