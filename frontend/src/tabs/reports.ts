// Reports: the daily report arrives with the next step; cost and harvest live here.

import { html } from "lit";
import type { Ctx, Tpl } from "../ctx";
import { ENERGY_HISTORY, energyTab } from "./energy";

export const REPORTS_HISTORY = ENERGY_HISTORY;

export function reportsTab(c: Ctx): Tpl {
  const u = c.t.ui;
  return html`
    <section class="card wide soon">
      <h2>${u.report_title}</h2>
      <p class="muted">${u.report_soon}</p>
    </section>
    ${energyTab(c)}`;
}
