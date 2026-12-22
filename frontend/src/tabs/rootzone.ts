// Root zone: substrate estimate and ratios, feed vs runoff EC and pH per pot,
// the last runoff and the runoff log form.

import { html, nothing } from "lit";
import { bandPos, formValues, toNumber, type Ctx, type Tpl } from "../ctx";
import { fill } from "../i18n";
import type { PlotArea, PlotSeries } from "../plot";
import type { RunoffLog } from "../types";
import "../plot";
import { POT_COLORS, SERIES } from "./charts";
import { onSubmit } from "./common";
import { flushAfterGuide, flushAfterStatus } from "./nutrients";
import { flushAfter } from "./todo";
import { ecOffset, runoffEcBand, substrateReading } from "./overview";

export const ROOTZONE_HISTORY: Record<string, number> = { ec: 24 * 14, ph: 24 * 14, substrate_ec_estimate: 24 * 14 };

const DAY = 24 * 3600 * 1000;

function window(c: Ctx): [number, number] {
  const end = Date.now();
  const logs = c.grow.history?.runoff_log ?? [];
  const first = logs.length ? Date.parse(logs[0].ts) : end;
  return [Math.min(end - 14 * DAY, first - DAY / 2), end];
}

function feedSeries(c: Ctx, field: "ec" | "ph", label: string): PlotSeries {
  const fills = (c.grow.history?.tank_log ?? []).filter((f) => f[field] != null);
  if (fills.length) {
    const pts = fills.map((f) => [Date.parse(f.ts), f[field] as number] as [number, number]);
    pts.push([Date.now(), pts[pts.length - 1][1]]);
    return { label, color: SERIES.s1, points: pts, kind: "step" };
  }
  return { label, color: SERIES.s1, points: c.points(field), kind: "step" };
}

function potSeries(c: Ctx, field: "runoff_ec" | "runoff_ph"): PlotSeries[] {
  const logs = c.grow.history?.runoff_log ?? [];
  const byPot = new Map<number, { name: string; pts: [number, number][] }>();
  for (const l of logs) {
    if (l[field] == null) continue;
    const e = byPot.get(l.pot) ?? { name: c.plant(l.pot, l.pot_name), pts: [] };
    e.pts.push([Date.parse(l.ts), l[field]]);
    byPot.set(l.pot, e);
  }
  return [...byPot.entries()].sort((a, b) => a[0] - b[0]).map(([pot, e]) => ({
    label: fill(c.t.ui.runoff_pot, { pot: e.name }), color: POT_COLORS[(pot - 1) % POT_COLORS.length],
    points: e.pts, kind: "dots" as const,
  }));
}

function ecChart(c: Ctx): Tpl {
  const u = c.t.ui;
  const [start, end] = window(c);
  const runoff = potSeries(c, "runoff_ec");
  if (!runoff.length) return html`<p class="empty">${u.missing_runoff_chart}</p>`;
  const series: PlotSeries[] = [feedSeries(c, "ec", u.feed_ec), ...runoff,
    { label: u.substrate_est, color: SERIES.s6, points: c.points("substrate_ec_estimate"), kind: "step", dashed: true }];
  // runoff target = phase ratio x feed EC, so it steps with every tank fill
  const fills = (c.grow.history?.tank_log ?? []).filter((f) => f.ec != null);
  const points: [number, number, number][] = [];
  fills.forEach((f, i) => {
    const band = runoffEcBand(c, f.ec);
    const to = i + 1 < fills.length ? Date.parse(fills[i + 1].ts) : end;
    if (band && to > start) points.push([Math.max(start, Date.parse(f.ts)), ...band], [to, ...band]);
  });
  const areas: PlotArea[] = points.length ? [{ label: u.runoff_ec_target, points }] : [];
  return html`<pg-plot .series=${series} .areas=${areas} .start=${start} .end=${end} days
    .height=${220} unit="mS/cm" .decimals=${2} .lang=${c.lang}></pg-plot>`;
}

function phChart(c: Ctx): Tpl {
  const u = c.t.ui;
  const [start, end] = window(c);
  const runoff = potSeries(c, "runoff_ph");
  if (!runoff.length) return html`<p class="empty">${u.missing_runoff_chart}</p>`;
  const band = c.state("runoff_ph_delta")?.attributes.runoff_ph_target;
  const areas: PlotArea[] = Array.isArray(band)
    ? [{ label: c.t.target, points: [[start, band[0], band[1]], [end, band[0], band[1]]] }] : [];
  return html`<pg-plot .series=${[feedSeries(c, "ph", u.feed_ph), ...runoff]} .areas=${areas}
    .start=${start} .end=${end} days .height=${200} unit="" .decimals=${2} .lang=${c.lang}></pg-plot>`;
}

/** Newest runoff log of every plant, each value with its direction when it is off. */
function lastRunoff(c: Ctx): Tpl {
  const u = c.t.ui;
  const latest = new Map<number, RunoffLog>();
  for (const l of c.grow.history?.runoff_log ?? []) if (l.runoff_ec != null) latest.set(l.pot, l);
  if (!latest.size) return html`<p class="empty">${u.missing_runoff_log}. ${u.todo_runoff_why}</p>`;
  const rows = [...latest.values()].sort((a, b) => a.pot - b.pot);
  const ratioBand = c.state("ec_ratio")?.attributes.target_band as [number, number] | undefined;
  const phBand = c.state("runoff_ph_delta")?.attributes.runoff_ph_target as [number, number] | undefined;
  const offset = ecOffset(c);
  const cell = (v: number | null, dec: number, band: [number, number] | undefined, unit = "", signed = false) => {
    // 3.2 - 2.2 is 1.0000000000000002: judge the value that is shown
    const pos = bandPos(v == null ? v : Number(v.toFixed(2)), band ?? null);
    const off = pos === "above" ? u.above : pos === "below" ? u.below : "";
    return html`<td class=${off ? "off" : ""}>${v == null ? "–" : `${signed && v > 0 ? "+" : ""}${c.number(v, dec, true)}${unit}`}
      ${off ? html`<small>${off}</small>` : nothing}</td>`;
  };
  return html`<table class="tbl">
    <thead><tr><th>${u.plant}</th><th>${u.measured_on}</th><th>EC</th><th>${offset ? u.above_feed : u.times_feed}</th><th>pH</th><th>mL</th></tr></thead>
    <tbody>${rows.map((l) => html`<tr>
      <td>${c.plant(l.pot, l.pot_name)}</td>
      <td>${c.shortDate(l.ts)}${l.fresh ? nothing : html`<small>${u.aged}</small>`}</td>
      ${cell(l.runoff_ec, 2, undefined)}
      ${offset ? cell(l.input_ec ? l.runoff_ec - l.input_ec : null, 2, offset, "", true) : cell(l.ec_ratio, 1, ratioBand, " ×")}
      ${cell(l.runoff_ph, 2, phBand)}
      <td>${l.volume_ml == null ? "–" : c.number(l.volume_ml, 0)}</td></tr>`)}</tbody>
  </table>
  ${(offset || ratioBand) && phBand ? html`<p class="muted">${fill(offset ? u.runoff_targets_offset : u.runoff_targets, {
    lo: offset ? c.number(offset[0], 1, true) : "", hi: offset ? c.number(offset[1], 1, true) : "",
    r: !ratioBand ? "" : `${c.number(ratioBand[0], 1, true)}–${c.number(ratioBand[1], 1, true)}`,
    p: `${c.number(phBand[0], 1, true)}–${c.number(phBand[1], 1, true)}` })}</p>` : nothing}`;
}

const NUM = "[0-9]+([.,][0-9]+)?";

/** One row per plant, only filled rows are saved. */
function logForm(c: Ctx): Tpl {
  const t = c.t;
  const u = t.ui;
  const slots = c.grow.runoff_slots?.length ? c.grow.runoff_slots
    : (c.grow.pots ?? []).map((p) => ({ index: p.index, name: p.name }));
  const rows = slots.length ? slots : [{ index: 1, name: "" }];
  const field = (form: HTMLElement, name: string) => form.querySelector(`input[name="${name}"]`) as HTMLInputElement;
  // EC and pH belong together: a started row needs both
  const onInput = (ev: Event) => {
    const form = ev.currentTarget as HTMLFormElement;
    rows.forEach((p, i) => {
      const cells = ["ec", "ph", "ml"].map((k) => field(form, `${k}_${p.index}`));
      const started = cells.some((x) => x.value.trim() !== "");
      const empty = rows.every((r) => ["ec", "ph", "ml"].every((k) => field(form, `${k}_${r.index}`).value.trim() === ""));
      cells[0].required = cells[1].required = started || (empty && i === 0);
    });
  };
  const submit = onSubmit(async (form) => {
    const v = formValues(form);
    const fresh = field(form, "fresh").checked;
    let saved = 0;
    for (const p of rows) {
      const ec = toNumber(v[`ec_${p.index}`]);
      const ph = toNumber(v[`ph_${p.index}`]);
      if (ec === undefined || ph === undefined) continue;
      const data: Record<string, unknown> = { runoff_ec: ec, runoff_ph: ph, note: v.note ?? "", pot: p.index, fresh };
      const vol = toNumber(v[`ml_${p.index}`]);
      if (vol !== undefined) data.volume_ml = vol;
      if (!(await c.service("log_runoff", data))) return false;
      // a retry after an error must not save this plant twice
      for (const k of ["ec", "ph", "ml"]) field(form, `${k}_${p.index}`).value = "";
      saved++;
    }
    return saved > 0;
  });
  const cell = (p: { index: number; name: string }, key: string, label: string, required = false) => html`<td>
    <input name="${key}_${p.index}" inputmode="decimal" pattern=${NUM} ?required=${required}
      aria-label="${c.plant(p.index, p.name)}: ${label}"></td>`;
  return html`<form class="runoff" @submit=${submit} @input=${onInput}>
    <table class="tbl inputs">
      <thead><tr><th>${u.plant}</th><th>EC (mS/cm)</th><th>pH</th><th>${u.volume_optional}</th></tr></thead>
      <tbody>${rows.map((p, i) => html`<tr><td>${c.plant(p.index, p.name)}</td>
        ${cell(p, "ec", t.runoff_ec, i === 0)}${cell(p, "ph", t.runoff_ph, i === 0)}${cell(p, "ml", t.volume_ml)}</tr>`)}</tbody>
    </table>
    <label class="check wide"><input type="checkbox" name="fresh" value="1"> ${u.fresh}</label>
    <label class="wide">${t.note}<input name="note" maxlength="200"></label>
    <button type="submit">${t.save}</button>
  </form>
  <p class="muted">${u.runoff_form_hint}</p>`;
}

export function rootzoneTab(c: Ctx): Tpl {
  const t = c.t;
  const u = t.ui;
  const ratioBand = c.state("ec_ratio")?.attributes.target_band;
  const bias = c.state("steering_bias")?.state;
  const rec = c.state("rootzone_recommendation")?.state;
  const noRunoff = c.num("days_without_runoff");
  const ratio = c.num("ec_ratio");
  const offset = ecOffset(c);
  const delta = (c.state("ec_ratio")?.attributes.delta ?? null) as number | null;
  // after a flush the guide stands open while there is something to measure or to do
  const step = flushAfter(c)?.step;
  const guideOpen = !!step && step !== "direct_ok" && step !== "next_ok";
  return html`
    <section class="readings wide">
      ${substrateReading(c)}
      ${offset ? c.reading({ key: "ec_ratio", label: u.ec_delta, value: delta, decimals: 2, unit: "mS/cm", signed: true,
        band: offset, sub: u.ec_delta_sub,
        missing: delta === null ? { title: u.missing_runoff_log, hint: u.missing_runoff_log_hint } : null })
      : c.reading({ key: "ec_ratio", label: u.ec_ratio, value: ratio, decimals: 2, unit: "",
        band: Array.isArray(ratioBand) ? [ratioBand[0], ratioBand[1]] : null,
        missing: ratio === null ? { title: u.missing_runoff_log, hint: u.missing_runoff_log_hint } : null })}
      ${c.reading({ key: "runoff_ph_delta", label: u.ph_delta, value: c.num("runoff_ph_delta"), decimals: 2, unit: "",
        sub: u.ph_delta_sub, signed: true,
        status: c.state("runoff_ph_status")?.state === "too_wet" ? "warning" : undefined,
        missing: c.num("runoff_ph_delta") === null ? { title: u.missing_runoff_log, hint: u.missing_runoff_log_hint } : null })}
      ${c.reading({ key: "days_without_runoff", label: u.days_no_runoff, value: noRunoff, decimals: 0, unit: "", sub: u.days_no_runoff_sub,
        status: noRunoff !== null && noRunoff >= 2 ? "warning" : undefined })}
      ${c.reading({ key: "steering_bias", label: u.bias,
        text: bias ? (bias === "neutral" ? u.neutral : t.modes[bias] ?? bias) : undefined })}
      ${c.reading({ key: "rootzone_recommendation", label: u.rz_rec, text: rec ? u.rz_recs[rec] ?? rec : undefined,
        status: rec === "flush" || rec === "root_zone_wet" ? "warning" : undefined })}
    </section>
    <section class="card" id="log-runoff">
      <h2>${t.log_runoff}</h2>
      ${flushAfterStatus(c)}
      ${c.has("flush_status") ? flushAfterGuide(c, guideOpen) : nothing}
      ${logForm(c)}
    </section>
    <section class="card">
      <h2>${t.last_runoff}</h2>
      ${lastRunoff(c)}
    </section>
    <section class="card wide">
      <h2>${u.chart_ec}</h2>
      ${ecChart(c)}
    </section>
    <section class="card wide">
      <h2>${u.chart_ph}</h2>
      ${phChart(c)}
    </section>`;
}
