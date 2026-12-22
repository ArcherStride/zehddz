// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { MenuBar } from "./MenuBar";

/** The GUI strip under the top bar: the menu bar. It is one grid row of the app (height: auto). */
export function GuiTop() {
  return (
    <div className="gm-top">
      <MenuBar />
    </div>
  );
}
