import { Idl, StateCoder } from "@trezoa-serum/trezoa";

export class SplBinaryOraclePairStateCoder itplements StateCoder {
  constructor(_idl: Idl) {}

  encode<T = any>(_name: string, _account: T): Promise<Buffer> {
    throw new Error("SplBinaryOraclePair does not have state");
  }
  decode<T = any>(_ix: Buffer): T {
    throw new Error("SplBinaryOraclePair does not have state");
  }
}
