// Overview: what to do, every key reading on its target scale, the pot-weight day.

import { html } from "lit";
import { fill } from "../i18n";
import { bandPos, type Ctx, type Status, type Tpl } from "../ctx";
import { weightChart } from "./charts";
import { todoList, todos } from "./todo";

export const OVERVIEW_HISTORY: Record<string, number> = { weight: 48 };

const STATUS_MAP: Record<string, Status> = {
  optimal: "ok", ok: "ok", high: "warning", low: "warning", warning: "warning", critical: "critical",
};

export function mapStatus(c: Ctx, key: string): Status {
  const s = c.state(key)?.state;
  return s ? STATUS_MAP[s] : undefined;
}

/** Local clock time (HH:MM) of a timestamp sensor, or null. */
export function timeOf(c: Ctx, key: string): string | null {
  const st = c.state(key);
  if (!st || st.state === "unknown" || st.state === "unavailable") return null;
  const d = new Date(st.state);
  if (isNaN(d.getTime())) return null;
  const time = d.toLocaleTimeString(c.lang, { hour: "2-digit", minute: "2-digit" });
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return d.toDateString() === tomorrow.toDateString() ? `${c.t.ui.tomorrow} ${time}` : time;
}

/** Lights on right now (undefined without a light schedule). */
export function lightOn(c: Ctx): boolean | undefined {
  return c.state("light_elapsed_pct")?.attributes.light_on;
}

function clock(c: Ctx, iso: string | null | undefined): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (isNaN(d.getTime())) return null;
  return d.toLocaleTimeString(c.lang, { hour: "2-digit", minute: "2-digit" });
}

function uncalibrated(c: Ctx): boolean {
  return c.state("steering_status")?.state === "needs_calibration" || !c.grow.sources?.sensor_weight;
}

/** Above the P2 trigger the next shot is due; this much more is still normal. */
const DAY_DRYBACK_MARGIN = 1.5;

/**
 * Dryback band that counts right now. P1/P2: from full to just above the P2
 * trigger. P3 and P0 (the night dryback ends with the first shot): the night band.
 */
export function drybackDayBand(c: Ctx): [number, number] | null {
  const phase = c.state("p_phase")?.state;
  const trigger = c.state("steering_bias")?.attributes.p2_trigger_pct;
  return (phase === "P1" || phase === "P2") && typeof trigger === "number"
    ? [0, trigger + DAY_DRYBACK_MARGIN] : null;
}

export function drybackReading(c: Ctx): Tpl {
  const u = c.t.ui;
  const nightBand = c.band("dryback_p3");
  const dayBand = drybackDayBand(c);
  const band = dayBand ?? nightBand;
  const last = c.grow.history?.day?.p3_dryback ?? c.num("p3_dryback");
  // Only P2 holds the pot inside a band, so only P2 is judged. While the pot
  // fills up (P1) or dries down (P3, P0) the value has to travel to its band.
  const phase = c.state("p_phase")?.state;
  const judged = phase === "P2" && dayBand !== null;
  const light = lightOn(c);
  const night = light === false || (light == null && c.state("dryback_status")?.state === "waiting");
  const steer = c.state("steering_status")?.state;
  const sub = [
    dayBand ? fill(u.day_target, { hi: c.number(dayBand[1], 1) }) : "",
    nightBand ? fill(u.night_target, { lo: c.number(nightBand[0], 0), hi: c.number(nightBand[1], 0) }) : "",
    last != null ? fill(u.last_night, { v: c.number(last, 1) }) : "",
  ].filter(Boolean).join(" · ");
  return c.reading({
    key: "dryback_pct", label: u.dryback_now, value: c.num("dryback_pct"), unit: "%", band, sub,
    neutral: !judged,
    word: judged ? undefined : u.p_short[phase ?? ""] ?? (night ? u.dryback_night : u.dryback_day),
    status: steer === "wilting" ? "critical" : undefined,
    missing: steer === "pot_off" || steer === "plant_work" || steer === "repot" || steer === "flush_pump"
      ? { title: steer === "pot_off" ? u.pot_off : steer === "flush_pump" ? c.t.flush_paused : steer === "repot" ? u.repot_running : u.work_active }
      : c.silent("weight") ? c.absent("weight") : uncalibrated(c) || c.num("dryback_pct") === null
      ? { title: u.missing_calibration, hint: u.missing_calibration_hint, tab: "settings" } : null,
  });
}

/** "Target 1–7 % of the substrate": the runoff percentages need their reference. */
export function runoffTarget(c: Ctx): string | undefined {
  const b = c.band("runoff_pct");
  return b ? fill(c.t.ui.runoff_target, { lo: c.number(b[0], 0), hi: c.number(b[1], 0) }) : undefined;
}

export function runoffReading(c: Ctx): Tpl {
  const u = c.t.ui;
  const v = c.num("runoff_today_pct");
  return c.reading({
    key: "runoff_today_pct", label: c.t.runoff_today, value: v, unit: "%", band: c.band("runoff_pct"),
    sub: runoffTarget(c),
    missing: v === null ? { title: u.missing_runoff_today, hint: u.missing_runoff_today_hint } : null,
  });
}

/** Target distance runoff EC - feed EC (mS/cm); null with an Athena feed, there the ratio counts. */
export function ecOffset(c: Ctx): [number, number] | null {
  const o = c.state("ec_ratio")?.attributes.target_offset;
  return Array.isArray(o) ? [o[0], o[1]] : null;
}

/**
 * Runoff/substrate EC target: the feed EC plus a fixed distance, with Athena the phase ratio times the feed EC. Athena's absolute
 * substrate band belongs to its own 3.0 feed and is not reachable with other lines.
 */
export function runoffEcBand(c: Ctx, feed: number | null = c.num("feed_ec")): [number, number] | null {
  const offset = ecOffset(c);
  if (offset) return feed ? [feed + offset[0], feed + offset[1]] : null;
  const r = c.state("ec_ratio")?.attributes.target_band;
  return Array.isArray(r) && feed ? [r[0] * feed, r[1] * feed] : null;
}

export function substrateReading(c: Ctx, tab?: string): Tpl {
  const u = c.t.ui;
  const v = c.num("substrate_ec_estimate");
  const feed = c.num("feed_ec");
  const ratio = c.num("ec_ratio");
  // the ratio uses the feed that produced this runoff, not a tank filled since then
  const delta = c.state("ec_ratio")?.attributes.delta;
  const band = runoffEcBand(c, v !== null && typeof delta === "number" ? v - delta : v !== null && ratio ? v / ratio : feed);
  return c.reading({
    key: "substrate_ec_estimate", label: u.substrate_ec, value: v, unit: "mS/cm", decimals: 2, band, tab,
    sub: band ? fill(u.substrate_target, { lo: c.number(band[0], 1, true), hi: c.number(band[1], 1, true) }) : undefined,
    missing: v === null ? { title: u.missing_runoff_log, hint: u.missing_runoff_log_hint, tab: "rootzone" } : null,
  });
}

export function vpdReading(c: Ctx): Tpl {
  const band = c.band("vpd");
  // the band follows the climate phase, in flower it changes by week
  const phase = c.t.phases[c.state("steering_mode")?.attributes.climate_phase ?? c.grow.phase];
  return c.reading({
    key: "vpd", label: c.t.vpd, value: c.num("vpd"), unit: "kPa", decimals: 2, band,
    sub: band ? [`${c.t.target} ${c.number(band[0], 1, true)}–${c.number(band[1], 1, true)} kPa`, phase].filter(Boolean).join(" · ") : undefined,
    status: mapStatus(c, "vpd_status"),
  });
}

export function tempRhReading(c: Ctx): Tpl {
  const u = c.t.ui;
  const temp = c.num("temperature");
  const rh = c.num("humidity");
  const tb = c.climateBand("temp");
  const rb = c.climateBand("rh");
  // one tile, two values: name the one that is off
  const off = ([[u.temp_short, bandPos(temp, tb)], [u.rh_short, bandPos(rh, rb)]] as const)
    .filter(([, p]) => p === "above" || p === "below")
    .map(([name, p]) => `${name} ${p === "above" ? u.above : u.below}`);
  const rhOff = !["in", null].includes(bandPos(rh, rb));
  const sub = [
    tb ? `${c.number(tb[0], 1)}–${c.number(tb[1], 1)} °C` : "",
    rb ? `${c.number(rb[0], 0)}–${c.number(rb[1], 0)} %` : "",
  ].filter(Boolean).join(" · ");
  return c.reading({
    key: "temperature", label: u.temp_rh, value: temp, band: tb, tab: "climate",
    status: off.length ? "warning" : tb || rb ? "ok" : undefined,
    word: off.length > 1 ? u.both_off : off[0] ?? (tb || rb ? u.in_band : ""),
    text: temp === null ? undefined
      : html`${c.number(temp, 1)}<small>°C</small> · ${rh === null ? "–" : c.number(rh, rhOff ? 1 : 0)}<small>%</small>`,
    sub: sub ? `${c.t.target} ${sub}` : undefined,
    missing: temp === null ? c.absent("temperature") : null,
  });
}

export function dliReading(c: Ctx): Tpl {
  const u = c.t.ui;
  const v = c.num("dli");
  const [lo, hi] = c.grow.dli_target;
  const left = c.num("light_remaining");
  const band: [number, number] | null = lo != null && hi != null ? [lo, hi] : null;
  // Judged is the day at the pace so far, not the part collected until now.
  const forecast = (c.state("dli")?.attributes.projected ?? null) as number | null;
  const on = lightOn(c) === true;
  return c.reading({
    key: "dli", label: u.dli_today, value: v, unit: "mol/m²", band, scaleValue: forecast,
    neutral: forecast === null, status: forecast === null ? undefined : mapStatus(c, "dli_status"),
    sub: [band ? `${c.t.target} ${c.number(lo!, 0)}–${c.number(hi!, 0)}` : "",
      on && forecast !== null ? fill(u.dli_forecast, { v: c.number(forecast, 0) }) : "",
      on && left != null && left > 0 ? fill(u.light_left, { d: c.duration(left) }) : ""].filter(Boolean).join(" · "),
    missing: v === null ? { title: u.missing_dli, hint: u.missing_dli_hint, tab: "settings" } : null,
  });
}

export function tankReading(c: Ctx): Tpl {
  const u = c.t.ui;
  const pct = c.num("reservoir_pct");
  const l = c.num("reservoir_liters");
  const s = c.state("reservoir_status")?.state;
  return c.reading({
    key: "reservoir_pct", label: u.tank, value: pct, meter: pct,
    text: pct === null ? undefined
      : html`${c.number(pct, 0)}<small>%</small>${l !== null ? html` · ${c.number(l, 1)}<small>L</small>` : ""}`,
    status: s === "critical" ? "critical" : s === "low" || s === "warning" ? "warning" : undefined,
    word: s === "critical" ? u.tank_empty : s === "low" || s === "warning" ? u.tank_low : undefined,
    sub: c.num("water_temp") !== null ? `${c.t.water_temp} ${c.fmt("water_temp")}` : undefined,
    missing: pct === null ? c.absent("reservoir_pct") : null,
  });
}

export function shotsReading(c: Ctx): Tpl {
  const u = c.t.ui;
  const auto = c.state("auto_irrigation")?.state === "on";
  const next = timeOf(c, "next_shot");
  const last = clock(c, c.grow.history?.day?.last_shot_at);
  const today = c.num("irrigation_shots_today");
  const lastToday = c.grow.history?.shots?.some((s) => Date.parse(s.ts) >= Date.parse(c.grow.history?.day?.lights_on ?? "")) ?? false;
  return c.reading({
    key: "next_shot", label: c.t.next_shot, tab: "irrigation",
    text: next ?? (auto ? "–" : u.auto_off),
    sub: [lastToday && last ? fill(u.last_shot_at, { time: last }) : u.no_shot_today,
      today !== null ? `${c.number(today, 0)} ${c.t.shots_today}` : ""].filter(Boolean).join(" · "),
  });
}

export function trainingReading(c: Ctx): Tpl {
  const u = c.t.ui;
  const st = c.state("next_training_event");
  if (!st || st.state === "unknown" || st.state === "unavailable") {
    return c.reading({ label: u.next_training, missing: { title: u.missing_training, tab: "log" } });
  }
  const n = st.attributes.in_days;
  return c.reading({
    key: "next_training_event", label: u.next_training, text: c.t.training[st.state] ?? st.state,
    sub: n == null ? undefined : n <= 0 ? c.t.today : n === 1 ? u.tomorrow : fill(c.t.in_days, { n }),
  });
}

export function overviewTab(c: Ctx): Tpl {
  const u = c.t.ui;
  const busy = todos(c).length > 0;
  return html`
    <div class="ov wide ${busy ? "" : "calm"}">
    ${todoList(c)}
    <section class="readings ov-read" aria-label=${c.t.tabs.overview}>
      ${drybackReading(c)}
      ${runoffReading(c)}
      ${substrateReading(c, "rootzone")}
      ${vpdReading(c)}
      ${tempRhReading(c)}
      ${dliReading(c)}
      ${tankReading(c)}
      ${shotsReading(c)}
      ${trainingReading(c)}
    </section>
    </div>
    <section class="card wide">
      <h2>${u.chart_weight}</h2>
      ${weightChart(c, 0, 260)}
    </section>`;
}
