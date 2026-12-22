// Chart builders shared by the overview and the irrigation tab: the pot
// weight day with its phase bands and target lines, nights and runoff days.

import { html } from "lit";
import { fill } from "../i18n";
import type { Ctx, Tpl } from "../ctx";
import type { PlotArea, PlotMarker, PlotRule, PlotSeries, PlotSpan } from "../plot";
import "../plot";
import type { DayInfo } from "../types";

const HOUR = 3600 * 1000;
const DAY = 24 * HOUR;
/** The running phase lasts at least a little longer than now. */
const SOON = 60 * 1000;

/** Fixed series colours (validated categorical order, light/dark set by the panel). */
export const SERIES = {
  s1: "var(--pg-s1)",
  s2: "var(--pg-s2)",
  s3: "var(--pg-s3)",
  s4: "var(--pg-s4)",
  s5: "var(--pg-s5)",
  s6: "var(--pg-s6)",
};
export const POT_COLORS = [SERIES.s2, SERIES.s3, SERIES.s4, SERIES.s5];

function ms(iso: string | null | undefined): number | null {
  if (!iso) return null;
  const v = Date.parse(iso);
  return isNaN(v) ? null : v;
}

export interface DayPhase {
  phase: string;
  start: number;
  end: number;
  future: boolean;
}

/** Today's light window split into P0-P3; future boundaries are estimates. */
export function dayPhases(day: DayInfo | undefined, now = Date.now()): { on: number; off: number; phases: DayPhase[]; current: string } | null {
  const on = ms(day?.lights_on);
  const off = ms(day?.lights_off);
  if (!day || on === null || off === null || off <= on) return null;
  const pt = day.phase_times ?? {};
  const cur = day.phase ?? "P3";
  let e1 = ms(pt.P1) ?? ms(day.first_shot_at) ?? (cur === "P0" ? Math.max(now + SOON, on + HOUR) : on + HOUR);
  let e2 = ms(pt.P2) ?? (cur === "P1" ? Math.max(now + SOON, e1 + HOUR) : e1 + 2 * HOUR);
  let e3 = ms(pt.P3) ?? ms(day.planned_last_shot_at) ?? off - 2 * HOUR;
  if (cur === "P2" && ms(pt.P3) === null) e3 = Math.max(now + SOON, e3);
  // a first shot from yesterday (carried over) does not belong to this day
  if (e1 < on) e1 = on + HOUR;
  e1 = Math.min(Math.max(e1, on), off);
  e2 = Math.min(Math.max(e2, e1), off);
  e3 = Math.min(Math.max(e3, e2), off);
  const parts: [string, number, number][] = [["P0", on, e1], ["P1", e1, e2], ["P2", e2, e3], ["P3", e3, off]];
  return {
    on,
    off,
    current: cur,
    phases: parts.filter(([, a, b]) => b > a).map(([phase, start, end]) => ({ phase, start, end, future: start > now })),
  };
}

function weightKey(c: Ctx, pot: number, perPot: boolean): string {
  const key = `pot${pot + 1}_weight`;
  return perPot && c.grow.entities[key] ? key : "weight";
}

export function weightHistoryKeys(c: { grow: { entities: Record<string, string>; pots?: unknown[] } }): string[] {
  const keys = ["weight"];
  const n = c.grow.pots?.length ?? 0;
  if (n > 1) for (let i = 1; i <= n; i++) keys.push(`pot${i}_weight`);
  return keys;
}

/** Pot weight over the last 24 h with phase bands, target lines, shots, yesterday dashed. */
export function weightChart(c: Ctx, pot = 0, height = 240, perPot = false): Tpl {
  const t = c.t;
  const u = t.ui;
  const now = Date.now();
  const start = now - DAY;
  const key = weightKey(c, pot, perPot);
  const all = c.points(key);
  const today = all.filter(([ts]) => ts >= start);
  const yesterday = all.filter(([ts]) => ts < start && ts >= start - DAY).map(([ts, v]) => [ts + DAY, v] as [number, number]);
  const info = c.grow.pots?.[pot];
  const fc = info?.field_capacity ?? (pot === 0 ? c.grow.calibration?.field_capacity ?? null : null);
  const dry = info?.dry_weight ?? (pot === 0 ? c.grow.calibration?.dry_weight ?? null : null);
  const tg = c.grow.history?.pot_targets?.[pot];
  // while P1 fills the pot, w_peak is only the heaviest weight so far
  const ref = tg?.w_peak_target ?? (c.grow.history?.day?.phase === "P1" ? fc ?? tg?.w_peak : tg?.w_peak ?? fc);
  const band = c.band("dryback_p3");

  const series: PlotSeries[] = [{ label: u.today, color: SERIES.s1, points: today, kind: "line" }];
  if (yesterday.length) series.push({ label: u.yesterday, color: SERIES.s1, points: yesterday, dashed: true });

  const rules: PlotRule[] = [];
  const areas: PlotArea[] = [];
  if (fc != null) rules.push({ y: fc, label: u.fc });
  if (tg?.w_peak_target != null && fc != null && Math.abs(tg.w_peak_target - fc) > (dry != null ? (fc - dry) * 0.06 : 5)) {
    rules.push({ y: tg.w_peak_target, label: u.peak_target });
  }
  if (ref != null && dry != null && ref > dry && band) {
    const w = (pct: number) => ref - (ref - dry) * (pct / 100);
    areas.push({
      label: `${u.dryback_target} ${c.number(band[0], 0)}–${c.number(band[1], 0)} %`,
      points: [[start, w(band[1]), w(band[0])], [now, w(band[1]), w(band[0])]],
    });
    const wilt = info?.wilt_weight ?? w(band[1] + 10);
    rules.push({ y: wilt, label: info?.wilt_weight ? u.wilt : u.wilt_derived, tone: "critical" });
  } else if (info?.wilt_weight) {
    rules.push({ y: info.wilt_weight, label: u.wilt, tone: "critical" });
  }

  const spans: PlotSpan[] = [];
  const dp = dayPhases(c.grow.history?.day, now);
  if (dp) {
    // previous light period and the nights around it (no phase times stored for yesterday)
    spans.push({ start: dp.off - DAY, end: dp.on, label: u.night, shade: 3 });
    spans.push({ start: dp.on - DAY, end: dp.off - DAY, label: u.dryback_day, shade: 0 });
    for (const p of dp.phases) spans.push({ start: p.start, end: p.end, label: p.phase, title: u.p_desc[p.phase], shade: p.phase === "P1" ? 1 : 0 });
    spans.push({ start: dp.off, end: dp.on + DAY, label: u.night, shade: 3 });
  }

  const markers: PlotMarker[] = (c.grow.history?.shots ?? []).map((s) => ({
    t: Date.parse(s.ts),
    label: `${u.shot_kinds[s.kind] ?? u.shot} ${c.number(s.ml, 0)} mL`,
  }));

  return html`<pg-plot .series=${series} .areas=${areas} .rules=${rules} .spans=${spans} .markers=${markers}
    .start=${start} .end=${now} .height=${height} unit="g" .decimals=${0} .lang=${c.lang}
    no-data=${c.has(key) ? u.missing_history : c.absent("weight").title}></pg-plot>`;
}

function dayMs(date: string): number {
  return new Date(`${date}T00:00:00`).getTime();
}

/** Night dryback (P3) per night as bars inside the target band. */
export function nightsChart(c: Ctx): Tpl {
  const u = c.t.ui;
  const nights = (c.grow.history?.nights ?? []).filter((n) => n.dryback != null);
  const band = c.band("dryback_p3");
  if (!nights.length) return html`<div class="empty">${u.missing_nights}</div>`;
  const pts = nights.map((n) => [dayMs(n.date), n.dryback as number] as [number, number]);
  const start = Math.min(pts[0][0], Date.now() - 14 * DAY);
  const end = pts[pts.length - 1][0] + DAY;
  return html`<pg-plot days zero .series=${[{
    label: c.t.p3_dryback, color: SERIES.s1, points: pts, kind: "bars",
    inBand: (v: number) => !band || (v >= band[0] && v <= band[1]),
  }]} .areas=${band ? [{ label: c.t.ui.dryback_target, points: [[start, band[0], band[1]], [end, band[0], band[1]]] }] : []}
    .start=${start} .end=${end} .height=${180} unit="%" .decimals=${1} .lang=${c.lang}></pg-plot>`;
}

/** Runoff per day in % of the substrate, bars inside the target band. */
export function runoffDaysChart(c: Ctx): Tpl {
  const u = c.t.ui;
  const days = (c.grow.history?.runoff_days ?? []).filter((d) => d.pct != null);
  const band = c.band("runoff_pct");
  if (!days.length) return html`<div class="empty">${u.missing_runoff_days}</div>`;
  const pts = days.map((d) => [dayMs(d.date), d.pct as number] as [number, number]);
  const start = Math.min(pts[0][0], Date.now() - 14 * DAY);
  const end = pts[pts.length - 1][0] + DAY;
  return html`<pg-plot days zero .series=${[{
    label: u.runoff_day, color: SERIES.s1, points: pts, kind: "bars",
    inBand: (v: number) => !band || (v >= band[0] && v <= band[1]),
  }]} .areas=${band ? [{ label: c.t.target, points: [[start, band[0], band[1]], [end, band[0], band[1]]] }] : []}
    .start=${start} .end=${end} .height=${170} unit="%" .decimals=${1} .lang=${c.lang}></pg-plot>`;
}

