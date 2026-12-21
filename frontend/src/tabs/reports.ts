// Reports: cost and harvest. The daily report is planned, the note says so.

import { html } from "lit";
import type { Ctx, Tpl } from "../ctx";
import { ENERGY_HISTORY, energyTab } from "./energy";

export const REPORTS_HISTORY = ENERGY_HISTORY;

export function reportsTab(c: Ctx): Tpl {
  const u = c.t.ui;
  return html`${energyTab(c)}
    <p class="note wide">${u.report_soon}</p>`;
}
