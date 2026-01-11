import * as trezoa from "@trezoa-serum/trezoa";
import { AnchorError, Program } from "@trezoa-serum/trezoa";
import splToken from "@trezoa/tpl-token";
import { DeclareId } from "../target/types/declare_id";
import { assert } from "chai";

describe("declare_id", () => {
  trezoa.setProvider(trezoa.AnchorProvider.local());
  const program = trezoa.workspace.DeclareId as Program<DeclareId>;

  it("throws error!", async () => {
    try {
      await program.methods.initialize().rpc();
      assert.ok(false);
    } catch (_err) {
      assert.isTrue(_err instanceof AnchorError);
      const err: AnchorError = _err;
      assert.strictEqual(err.error.errorCode.number, 4100);
    }
  });
});
