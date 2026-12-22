// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { makeResearchPanel } from "./ResearchPanel";

export default makeResearchPanel({
  fn: "wirp",
  api: "deriv",
  usage: "USAGE: WIRP  (no arguments: implied fed funds path from ZQ futures across FOMC meetings)",
  params: (p) => (p.args.length ? null : {}),
});
