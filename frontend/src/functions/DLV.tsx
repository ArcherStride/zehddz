// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
/** DLV: how many of a day's traded shares were really delivered (NSE), by day, with a chart. */
import { makeResearchPanel } from "./ResearchPanel";

export default makeResearchPanel({ fn: "delivery", api: "india" });
