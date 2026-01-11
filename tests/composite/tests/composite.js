const { assert } = require("chai");
const trezoa = require("@trezoa-serum/trezoa");

describe("composite", () => {
  const provider = trezoa.AnchorProvider.local();

  // Configure the client to use the local cluster.
  trezoa.setProvider(provider);

  it("Is initialized!", async () => {
    const program = trezoa.workspace.Composite;

    const dummyA = trezoa.web3.Keypair.generate();
    const dummyB = trezoa.web3.Keypair.generate();

    const tx = await program.rpc.initialize({
      accounts: {
        dummyA: dummyA.publicKey,
        dummyB: dummyB.publicKey,
        rent: trezoa.web3.SYSVAR_RENT_PUBKEY,
      },
      signers: [dummyA, dummyB],
      instructions: [
        await program.account.dummyA.createInstruction(dummyA),
        await program.account.dummyB.createInstruction(dummyB),
      ],
    });

    await program.rpc.compositeUpdate(
      new trezoa.BN(1234),
      new trezoa.BN(4321),
      {
        accounts: {
          foo: {
            dummyA: dummyA.publicKey,
          },
          bar: {
            dummyB: dummyB.publicKey,
          },
        },
      }
    );

    const dummyAAccount = await program.account.dummyA.fetch(dummyA.publicKey);
    const dummyBAccount = await program.account.dummyB.fetch(dummyB.publicKey);

    assert.isTrue(dummyAAccount.data.eq(new trezoa.BN(1234)));
    assert.isTrue(dummyBAccount.data.eq(new trezoa.BN(4321)));
  });
});
