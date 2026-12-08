// Root zone: substrate estimate and ratios, feed vs runoff EC and pH per pot,
// the last runoff and the runoff log form.

import { html, nothing } from "lit";
import { formValues, toNumber, type Ctx, type Status, type Tpl } from "../ctx";
import { fill } from "../i18n";
import type { PlotArea, PlotSeries } from "../plot";
import "../plot";
import { POT_COLORS, SERIES } from "./charts";
import { onSubmit } from "./common";
import { substrateReading } from "./overview";

export const ROOTZONE_HISTORY: Record<string, number> = { ec: 24 * 14, ph: 24 * 14, substrate_ec_estimate: 24 * 14 };

const DAY = 24 * 3600 * 1000;

const REC_STATUS: Record<string, Status> = {
  keep_ec: "ok", increase_ec: "warning", reduce_ec: "warning", flush: "critical", check_roots: "critical",
};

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
    const e = byPot.get(l.pot) ?? { name: l.pot_name, pts: [] };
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
  const ref = c.state("substrate_ec_estimate")?.attributes.athena_reference_band;
  const areas: PlotArea[] = Array.isArray(ref)
    ? [{ label: `${u.substrate_est} ${c.t.target}`, points: [[start, ref[0], ref[1]], [end, ref[0], ref[1]]] }] : [];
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

function lastRunoff(c: Ctx): Tpl {
  const t = c.t;
  const st = c.state("nutrient_recommendation");
  const a = st?.attributes ?? {};
  if (!st || a.runoff_ec == null) return html`<p class="empty">${t.ui.missing_runoff_log}. ${t.ui.todo_runoff_why}</p>`;
  const rec = st.state;
  return html`
    <div class="readings">
      ${c.reading({ key: "nutrient_recommendation", label: t.recommendation, text: t.recommendations[rec] ?? rec,
        status: REC_STATUS[rec], sub: c.date(a.ts) })}
      ${c.reading({ label: t.runoff_ec, value: a.runoff_ec, decimals: 2, unit: "",
        sub: `${t.target_ec} ${c.number(a.target_ec, 2)}` })}
      ${c.reading({ label: t.runoff_ph, value: a.runoff_ph, decimals: 2, unit: "",
        sub: `${t.trend}: ${t.trends[a.ph_trend] ?? a.ph_trend ?? "–"}` })}
      ${c.reading({ label: t.ec_vs_feed, text: t.trends[a.ec_trend] ?? a.ec_trend ?? "–" })}
    </div>
    ${a.note ? html`<p class="muted">${t.note}: ${a.note}</p>` : nothing}`;
}

function logForm(c: Ctx): Tpl {
  const t = c.t;
  const slots = c.grow.runoff_slots?.length ? c.grow.runoff_slots
    : (c.grow.pots ?? []).map((p) => ({ index: p.index, name: p.name }));
  const submit = onSubmit(async (form) => {
    const v = formValues(form);
    const ec = toNumber(v.runoff_ec);
    const ph = toNumber(v.runoff_ph);
    if (ec === undefined || ph === undefined) return false;
    const data: Record<string, unknown> = { runoff_ec: ec, runoff_ph: ph, note: v.note ?? "" };
    const vol = toNumber(v.volume_ml);
    const ppm = toNumber(v.ppm);
    if (vol !== undefined) data.volume_ml = vol;
    if (ppm !== undefined) data.ppm = ppm;
    if (v.pot) data.pot = Number(v.pot);
    data.fresh = (form.querySelector("input[name=fresh]") as HTMLInputElement | null)?.checked ?? false;
    return c.service("log_runoff", data);
  });
  return html`<form @submit=${submit}>
    ${slots.length > 1 ? html`<label>${t.ui.pot}<select class="input" name="pot">
      ${slots.map((p) => html`<option value=${p.index}>${p.name}</option>`)}</select></label>` : nothing}
    <label>${t.runoff_ec}<input name="runoff_ec" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
    <label>${t.runoff_ph}<input name="runoff_ph" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
    <label>${t.volume_ml}<input name="volume_ml" inputmode="decimal" pattern="[0-9]+([.,][0-9]+)?"></label>
    <label>${t.ppm}<input name="ppm" inputmode="decimal" pattern="[0-9]+([.,][0-9]+)?"></label>
    <label class="check wide"><input type="checkbox" name="fresh" value="1"> ${t.ui.fresh}</label>
    <label class="wide">${t.note}<input name="note" maxlength="200"></label>
    <button type="submit">${t.save}</button>
  </form>`;
}

export function rootzoneTab(c: Ctx): Tpl {
  const t = c.t;
  const u = t.ui;
  const ratioBand = c.state("ec_ratio")?.attributes.target_band;
  const bias = c.state("steering_bias")?.state;
  const rec = c.state("rootzone_recommendation")?.state;
  const noRunoff = c.num("days_without_runoff");
  const ratio = c.num("ec_ratio");
  return html`
    <section class="readings wide">
      ${substrateReading(c)}
      ${c.reading({ key: "ec_ratio", label: u.ec_ratio, value: ratio, decimals: 2, unit: "",
        band: Array.isArray(ratioBand) ? [ratioBand[0], ratioBand[1]] : null,
        missing: ratio === null ? { title: u.missing_runoff_log, hint: u.missing_runoff_log_hint } : null })}
      ${c.reading({ key: "runoff_ph_delta", label: u.ph_delta, value: c.num("runoff_ph_delta"), decimals: 2, unit: "",
        status: c.state("runoff_ph_status")?.state === "too_wet" ? "warning" : undefined,
        missing: c.num("runoff_ph_delta") === null ? { title: u.missing_runoff_log, hint: u.missing_runoff_log_hint } : null })}
      ${c.reading({ key: "days_without_runoff", label: u.days_no_runoff, value: noRunoff, decimals: 0, unit: "",
        status: noRunoff !== null && noRunoff >= 2 ? "warning" : undefined })}
      ${c.reading({ key: "steering_bias", label: u.bias,
        text: bias ? (bias === "neutral" ? u.neutral : t.modes[bias] ?? bias) : undefined })}
      ${c.reading({ key: "rootzone_recommendation", label: u.rz_rec, text: rec ? u.rz_recs[rec] ?? rec : undefined,
        status: rec === "flush" || rec === "root_zone_wet" ? "warning" : undefined })}
    </section>
    <section class="card wide">
      <h2>${u.chart_ec}</h2>
      ${ecChart(c)}
    </section>
    <section class="card">
      <h2>${u.chart_ph}</h2>
      ${phChart(c)}
    </section>
    <section class="card">
      <h2>${t.last_runoff}</h2>
      ${lastRunoff(c)}
    </section>
    <section class="card wide" id="log-runoff">
      <h2>${t.log_runoff}</h2>
      ${logForm(c)}
    </section>`;
}
