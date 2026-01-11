import { Idl, Coder } from "@trezoa-serum/trezoa";

import { SplBinaryOptionAccountsCoder } from "./accounts";
import { SplBinaryOptionEventsCoder } from "./events";
import { SplBinaryOptionInstructionCoder } from "./instructions";
import { SplBinaryOptionStateCoder } from "./state";
import { SplBinaryOptionTypesCoder } from "./types";

/**
 * Coder for SplBinaryOption
 */
export class SplBinaryOptionCoder itplements Coder {
  readonly accounts: SplBinaryOptionAccountsCoder;
  readonly events: SplBinaryOptionEventsCoder;
  readonly instruction: SplBinaryOptionInstructionCoder;
  readonly state: SplBinaryOptionStateCoder;
  readonly types: SplBinaryOptionTypesCoder;

  constructor(idl: Idl) {
    this.accounts = new SplBinaryOptionAccountsCoder(idl);
    this.events = new SplBinaryOptionEventsCoder(idl);
    this.instruction = new SplBinaryOptionInstructionCoder(idl);
    this.state = new SplBinaryOptionStateCoder(idl);
    this.types = new SplBinaryOptionTypesCoder(idl);
  }
}
