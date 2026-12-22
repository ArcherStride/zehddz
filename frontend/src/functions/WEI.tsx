// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { Board } from "./Board";
import { WEI as DEF } from "./boards";
import { FuturesBoard } from "./indiaPanels";
import type { FunctionProps } from "./registry";

export default function WEI(props: FunctionProps) {
  return props.args[0]?.toUpperCase() === "FUT" ? <FuturesBoard {...props} /> : <Board {...props} def={DEF} />;
}
