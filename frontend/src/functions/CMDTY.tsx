// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { Board } from "./Board";
import { CMDTY as DEF } from "./boards";
import type { FunctionProps } from "./registry";

export default function CMDTY(props: FunctionProps) {
  return <Board {...props} def={DEF} />;
}
