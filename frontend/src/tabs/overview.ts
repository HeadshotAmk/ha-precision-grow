// Overview: what to do, every key reading on its target scale, the pot-weight day.

import { html } from "lit";
import { fill } from "../i18n";
import type { Ctx, Status, Tpl } from "../ctx";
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
  return d.toLocaleTimeString(c.lang, { hour: "2-digit", minute: "2-digit" });
}

function clock(c: Ctx, iso: string | null | undefined): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (isNaN(d.getTime())) return null;
  return d.toLocaleTimeString(c.lang, { hour: "2-digit", minute: "2-digit" });
}

function uncalibrated(c: Ctx): boolean {
  const s = c.state("steering_status")?.state;
  return s === "needs_calibration" || s === "no_weight";
}

export function drybackReading(c: Ctx): Tpl {
  const u = c.t.ui;
  const band = c.band("dryback_p3");
  const last = c.grow.history?.day?.p3_dryback ?? c.num("p3_dryback");
  // The P3 band judges only the night dryback (measured at lights-on). The
  // live value is shown against it for orientation, never as "below target".
  const lightOn = c.state("light_elapsed_pct")?.attributes.light_on;
  const night = lightOn === false || (lightOn == null && c.state("dryback_status")?.state === "waiting");
  const steer = c.state("steering_status")?.state;
  const sub = [
    band ? fill(u.night_target, { lo: c.number(band[0], 0), hi: c.number(band[1], 0) }) : "",
    last != null ? fill(u.last_night, { v: c.number(last, 1) }) : "",
  ].filter(Boolean).join(" · ");
  return c.reading({
    key: "dryback_pct", label: u.dryback_now, value: c.num("dryback_pct"), unit: "%", band, sub,
    neutral: true,
    word: night ? u.dryback_night : u.dryback_day,
    status: steer === "wilting" ? "critical" : undefined,
    missing: uncalibrated(c) || c.num("dryback_pct") === null
      ? { title: u.missing_calibration, hint: u.missing_calibration_hint, tab: "settings" } : null,
  });
}

export function runoffReading(c: Ctx): Tpl {
  const u = c.t.ui;
  const v = c.num("runoff_today_pct");
  return c.reading({
    key: "runoff_today_pct", label: c.t.runoff_today, value: v, unit: "%", band: c.band("runoff_pct"),
    missing: v === null ? { title: u.missing_runoff_today, hint: u.missing_runoff_today_hint } : null,
  });
}

export function substrateReading(c: Ctx): Tpl {
  const u = c.t.ui;
  const v = c.num("substrate_ec_estimate");
  const ref = c.state("substrate_ec_estimate")?.attributes.athena_reference_band as [number, number] | undefined;
  return c.reading({
    key: "substrate_ec_estimate", label: u.substrate_ec, value: v, unit: "mS/cm", decimals: 2,
    band: Array.isArray(ref) ? [ref[0], ref[1]] : null,
    missing: v === null ? { title: u.missing_runoff_log, hint: u.missing_runoff_log_hint, tab: "rootzone" } : null,
  });
}

export function vpdReading(c: Ctx): Tpl {
  return c.reading({
    key: "vpd", label: c.t.vpd, value: c.num("vpd"), unit: "kPa", decimals: 2, band: c.band("vpd"),
    status: mapStatus(c, "vpd_status"),
  });
}

export function tempRhReading(c: Ctx): Tpl {
  const u = c.t.ui;
  const temp = c.num("temperature");
  const rh = c.num("humidity");
  const tb = c.band("temp_day");
  const rb = c.band("rh");
  const sub = [
    tb ? `${c.number(tb[0], 1)}–${c.number(tb[1], 1)} °C` : "",
    rb ? `${c.number(rb[0], 0)}–${c.number(rb[1], 0)} %` : "",
  ].filter(Boolean).join(" · ");
  return c.reading({
    key: "temperature", label: u.temp_rh, value: temp, band: tb,
    text: temp === null ? undefined
      : html`${c.number(temp, 1)}<small>°C</small> · ${rh === null ? "–" : c.number(rh, 0)}<small>%</small>`,
    sub: sub ? `${c.t.target} ${sub}` : undefined,
    missing: temp === null ? { title: u.missing_sensor } : null,
  });
}

export function dliReading(c: Ctx): Tpl {
  const u = c.t.ui;
  const v = c.num("dli");
  const [lo, hi] = c.grow.dli_target;
  const left = c.num("light_remaining");
  const band: [number, number] | null = lo != null && hi != null ? [lo, hi] : null;
  return c.reading({
    key: "dli", label: u.dli_so_far, value: v, unit: "mol/m²", band,
    status: mapStatus(c, "dli_status"),
    sub: [band ? `${c.t.target} ${c.number(lo!, 0)}–${c.number(hi!, 0)}` : "",
      left != null && left > 0 ? fill(u.light_left, { h: c.number(left, 1) }) : ""].filter(Boolean).join(" · "),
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
    sub: c.num("water_temp") !== null ? `${c.t.water_temp} ${c.fmt("water_temp")}` : undefined,
    missing: pct === null ? { title: u.missing_sensor } : null,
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
      ${substrateReading(c)}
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
