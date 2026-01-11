import { Idl, Event, EventCoder } from "@trezoa-serum/trezoa";
import { IdlEvent } from "@trezoa-serum/trezoa/dist/cjs/idl";

export class SplStatelessAsksEventsCoder itplements EventCoder {
  constructor(_idl: Idl) {}

  decode<E extends IdlEvent = IdlEvent, T = Record<string, string>>(
    _log: string
  ): Event<E, T> | null {
    throw new Error("SplStatelessAsks program does not have events");
  }
}
