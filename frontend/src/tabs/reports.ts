// Reports: one daily report at a time (reports.py), cost and harvest below it.

import { html, nothing } from "lit";
import type { Ctx, Tpl } from "../ctx";
import { alertText, fill } from "../i18n";
import type { DailyReport, ReportClimate, ReportStats } from "../types";
import { ENERGY_HISTORY, energyTab } from "./energy";
import { eventText } from "./growlog";

export const REPORTS_HISTORY = ENERGY_HISTORY;

export interface ReportsView {
  /** Newest first; undefined while loading. */
  reports: DailyReport[] | undefined;
  /** Shown day; null = the newest. */
  date: string | null;
  select(date: string | null): void;
}

const METRICS = [
  { key: "temp", unit: "°C", digits: 1 },
  { key: "humidity", unit: "%", digits: 1 },
  { key: "vpd", unit: "kPa", digits: 2 },
] as const;

/** Time of day as stored, like the grow log. */
const clock = (ts: string | undefined) => ts?.slice(11, 16) ?? "";

function num(c: Ctx, v: number | null, digits: number, unit = ""): string {
  return v == null ? c.t.ui.report.none : `${c.number(v, digits, true)} ${unit}`.trim();
}

function range(c: Ctx, band: [number, number], digits: number, unit: string): string {
  return `${c.number(band[0], digits)}–${c.number(band[1], digits)} ${unit}`.trim();
}

/** " (target 30–40 %)" or nothing. */
function target(c: Ctx, band: [number, number] | null, unit: string): string {
  return band ? ` (${c.t.ui.report.target} ${range(c, band, 1, unit)})` : "";
}

function kv(rows: [string, string][]): Tpl {
  return html`<div class="kv">${rows.map(([k, v]) => html`<span>${k}</span><b>${v}</b>`)}</div>`;
}

function irrigation(c: Ctx, r: DailyReport): Tpl {
  const t = c.t.ui.report;
  const i = r.irrigation;
  return html`<section>
    <h3>${t.irrigation}</h3>
    ${kv([
      [t.shots, num(c, i.shots, 0)],
      [t.per_plant, num(c, i.ml_per_plant, 0, "mL")],
      [t.total, num(c, i.total_l, 2, "L")],
      [t.runoff, num(c, i.runoff_pct, 1, "%") + target(c, i.runoff_target, "%")],
    ])}
  </section>`;
}

function rootZone(c: Ctx, r: DailyReport): Tpl {
  const t = c.t.ui.report;
  const root = r.root;
  const rows: [string, string][] = [
    [t.night_dryback, num(c, root.night_dryback, 1, "%") + target(c, root.dryback_target, "%")],
  ];
  if (root.pore_ec != null) rows.push([t.pore_ec, num(c, root.pore_ec, 2)]);
  if (!root.runoff.length) rows.push([t.measurements, t.none]);
  return html`<section>
    <h3>${t.root}</h3>
    ${kv(rows)}
    ${root.runoff.length ? html`<ul class="list">
      ${root.runoff.map((e) => html`<li>
        <span>${clock(e.ts)}</span>
        <span class="grow">${t.runoff} ${e.pot_name || `${t.plant} ${e.pot || 1}`}</span>
        <span>EC ${num(c, e.runoff_ec, 2)}<br>pH ${num(c, e.runoff_ph, 2)}</span>
      </li>`)}
    </ul>` : nothing}
  </section>`;
}

function pots(c: Ctx, r: DailyReport): Tpl {
  const t = c.t.ui.report;
  if (!r.pots.length) return nothing;
  return html`<section>
    <h3>${t.plants}</h3>
    <div class="scroll"><table class="tbl">
      <thead><tr><th>${t.plant}</th><th>${t.runoff}</th><th>${t.dryback_off}</th></tr></thead>
      <tbody>${r.pots.map((p) => html`<tr>
        <td>${p.name}</td><td>${num(c, p.runoff_pct, 1, "%")}</td><td>${num(c, p.dryback_pct, 1, "%")}</td>
      </tr>`)}</tbody>
    </table></div>
  </section>`;
}

function stats(c: Ctx, s: ReportStats | null | undefined, digits: number, unit: string): Tpl {
  if (!s) return html`${c.t.ui.report.none}`;
  return html`${num(c, s.avg, digits, unit)}<small>${c.number(s.min, digits, true)}–${c.number(s.max, digits, true)}</small>`;
}

function goal(c: Ctx, m: ReportClimate | null, digits: number, unit: string): Tpl {
  if (!m?.band) return html`–`;
  const t = c.t.ui.report;
  return html`${range(c, m.band, digits, unit)}<small>${m.in_range_pct == null
    ? t.none : fill(t.in_range, { p: m.in_range_pct })}</small>`;
}

function climate(c: Ctx, r: DailyReport): Tpl {
  const t = c.t.ui.report;
  const names = { temp: c.t.ui.temp_short, humidity: c.t.ui.rh_short, vpd: "VPD" };
  return html`<section class="wide">
    <h3>${t.climate}</h3>
    <div class="scroll"><table class="tbl">
      <thead><tr><th></th><th>${t.lights_on}</th><th>${t.night}</th><th>${t.goal}</th></tr></thead>
      <tbody>${METRICS.map(({ key, unit, digits }) => {
        const m = r.climate[key];
        return html`<tr><td>${names[key]}</td><td>${stats(c, m?.day, digits, unit)}</td>
          <td>${stats(c, m?.night, digits, unit)}</td><td>${goal(c, m, digits, unit)}</td></tr>`;
      })}</tbody>
    </table></div>
    <p class="muted small">${t.climate_hint}</p>
  </section>`;
}

function supply(c: Ctx, r: DailyReport): Tpl {
  const t = c.t.ui.report;
  const rows: [string, string][] = [
    [t.dli, num(c, r.light.dli, 1, "mol/m²") + target(c, r.light.target, "mol/m²")],
    [t.tank_left, num(c, r.tank.left_l, 1, "L")],
    ...r.tank.fills.map((f): [string, string] => [
      `${t.fill} ${clock(f.ts)}`,
      `${num(c, f.volume_l, 1, "L")}, EC ${num(c, f.ec, 2)}, pH ${num(c, f.ph, 2)}`,
    ]),
    [t.power, num(c, r.energy.kwh, 2, "kWh")],
    [t.power_cost, r.energy.eur == null ? t.none : c.money(r.energy.eur)],
  ];
  return html`<section>
    <h3>${t.supply}</h3>
    ${kv(rows)}
  </section>`;
}

function alerts(c: Ctx, r: DailyReport): Tpl {
  const t = c.t.ui.report;
  return html`<section class="wide">
    <h3>${t.alerts}</h3>
    ${r.alerts.length ? html`<ul class="list">
      ${r.alerts.map((a) => html`<li>
        <span class="sev ${a.severity}"></span>
        <span>${clock(a.first)}</span>
        <span class="grow">${alertText(c.t, { severity: a.severity, message: a.message, key: a.key ?? undefined, params: a.params ?? undefined })}</span>
        <span>${c.duration(a.minutes)}</span>
      </li>`)}
    </ul>` : html`<p class="muted">${t.no_alerts}</p>`}
  </section>`;
}

function events(c: Ctx, r: DailyReport): Tpl {
  if (!r.events.length) return nothing;
  return html`<section class="wide">
    <h3>${c.t.ui.report.events}</h3>
    <ul class="list">
      ${r.events.map((e) => html`<li><span>${clock(e.ts)}</span><span class="grow">${eventText(c, e)}</span></li>`)}
    </ul>
  </section>`;
}

function reportCard(c: Ctx, view: ReportsView): Tpl {
  const t = c.t.ui.report;
  const list = view.reports;
  if (!list?.length) {
    return html`<div class="card wide">
      <h2>${t.title}</h2>
      <p class="${list ? "empty" : "muted"}">${list ? t.empty : c.t.loading}</p>
    </div>`;
  }
  const i = Math.max(0, list.findIndex((r) => r.date === view.date));
  const r = list[i];
  // the newest stays "newest", so the next report shows up by itself
  const show = (n: number) => view.select(n === 0 ? null : list[n].date);
  const sub = [
    r.phase ? c.t.phases[r.phase] ?? r.phase : "",
    r.day_total != null ? fill(t.grow_day, { n: r.day_total }) : "",
    r.flower_day != null ? fill(t.flower_day, { n: r.flower_day }) : "",
  ].filter(Boolean).join(" · ");
  return html`<div class="card wide">
    <div class="cardhead">
      <h2>${t.title}</h2>
      <div class="daynav">
        <button class="action" aria-label=${t.prev} title=${t.prev} ?disabled=${i >= list.length - 1}
          @click=${() => show(i + 1)}>‹</button>
        <span aria-live="polite">${c.date(r.date)}</span>
        <button class="action" aria-label=${t.next} title=${t.next} ?disabled=${i === 0}
          @click=${() => show(i - 1)}>›</button>
      </div>
    </div>
    ${sub ? html`<p class="muted">${sub}</p>` : nothing}
    ${r.partial ? html`<p class="alert warning">${fill(t.partial, { h: c.number(r.gap_min / 60, 0) })}</p>` : nothing}
    <div class="rsections">
      ${irrigation(c, r)}
      ${rootZone(c, r)}
      ${pots(c, r)}
      ${climate(c, r)}
      ${supply(c, r)}
      ${alerts(c, r)}
      ${events(c, r)}
    </div>
  </div>`;
}

export function reportsTab(c: Ctx, view: ReportsView): Tpl {
  return html`${reportCard(c, view)}
    ${energyTab(c)}`;
}
