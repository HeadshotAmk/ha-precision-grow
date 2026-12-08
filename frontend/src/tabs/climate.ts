// Climate: readings on their target scales, the VPD map, 24 h lanes, DLI pace,
// transpiration.

import { html, nothing } from "lit";
import type { Series } from "../chart";
import "../chart";
import type { Ctx, Tpl } from "../ctx";
import type { PlotArea } from "../plot";
import "../plot";
import "../vpd-map";
import { SERIES } from "./charts";
import { chartRange } from "./common";
import { dayPhases } from "./charts";
import { fill } from "../i18n";
import { toggle } from "./irrigation";
import { dliReading, mapStatus, vpdReading } from "./overview";

/** climate_status values the automation cannot fix itself (as climate.PROBLEMS). */
export const CLIMATE_PROBLEMS = [
  "sensor_error", "too_warm_no_cooling", "too_cold_no_heater", "too_humid_no_device",
  "humidifier_tank_empty", "too_dry_no_device", "water_less",
];

type Band = [number, number];

function bandText(c: Ctx, b: unknown, unit: string, dec = 1): string {
  return Array.isArray(b) && b.length === 2 ? `${c.number(b[0], dec)}–${c.number(b[1], dec)} ${unit}` : "–";
}

/** Compact climate automation card: switch, status, targets now (day/night), devices. */
function climateAutomationCard(c: Ctx): Tpl {
  const t = c.t;
  const u = t.ui;
  const st = c.state("climate_status");
  if (!st) return nothing;
  const a = st.attributes as Record<string, any>;
  const on = st.state !== "off";
  const status = on ? st.state : (a.advice as string | undefined);
  const statusText = status ? t.climate_states[status] ?? status : undefined;
  const tg = (a.targets ?? {}) as Record<string, any>;
  const devices = (a.devices ?? {}) as Record<string, { state: string | null; desired: string | null; reason: string | null }>;
  const names = Object.keys(devices);
  const sev = !on ? undefined : status === "sensor_error" ? "critical"
    : status && CLIMATE_PROBLEMS.includes(status) ? "warning" : "ok";
  const tempBand = Array.isArray(tg.temp) ? (tg.temp as Band) : null;
  const rhBand = Array.isArray(tg.rh) ? (tg.rh as Band) : null;
  const boost = typeof tg.heater_boost === "number" && tg.heater_boost > 0 ? fill(u.climate_boost, { b: c.number(tg.heater_boost, 1) }) : "";
  const onOff = (s: string | null) => s === "on" ? u.state_on : s === "off" ? u.state_off : u.climate_unavailable;
  return html`<section class="card wide">
    <h2>${u.climate_auto}</h2>
    <div class="switches">${toggle(c, "climate_automation", u.climate_auto)}</div>
    <div class="readings steer">
      ${c.reading({ key: "climate_status", label: u.climate_status,
        text: on ? statusText : fill(u.climate_off_advice, { s: statusText ?? "–" }), status: sev })}
      ${c.reading({ key: "climate_temp_target", label: u.climate_temp_now, value: c.num("climate_temp_target"),
        unit: "°C", band: tempBand, neutral: true, word: tg.night ? u.climate_night_active : undefined,
        sub: [fill(u.climate_day_night, { d: bandText(c, tg.temp_day, "°C"), n: bandText(c, tg.temp_night, "°C") }), boost]
          .filter(Boolean).join(" · ") })}
      ${c.reading({ key: "climate_rh_target", label: u.climate_rh_now, value: c.num("climate_rh_target"),
        unit: "%", decimals: 0, band: rhBand, neutral: true, word: tg.night ? u.climate_night_active : undefined,
        sub: fill(u.climate_day_night, { d: bandText(c, tg.rh_day, "%", 0), n: bandText(c, tg.rh_night, "%", 0) }) })}
    </div>
    ${names.length ? html`<h3>${u.climate_devices}</h3>
      <div class="kv">
        ${names.map((n) => {
          const d = devices[n];
          const change = on && d.desired && d.state && d.desired !== d.state ? ` → ${onOff(d.desired)}` : "";
          const why = d.reason ? ` · ${t.climate_reasons[d.reason] ?? d.reason}` : "";
          return html`<span>${t.climate_device_names[n] ?? n}</span><b>${onOff(d.state)}${change}${why}</b>`;
        })}
      </div>` : html`<p class="muted">${u.climate_no_devices}</p>`}
    <p class="note">${u.climate_blueprint}</p>
  </section>`;
}

export function climateNeedsAttention(c: Ctx): string | null {
  const st = c.state("climate_status")?.state;
  return st && CLIMATE_PROBLEMS.includes(st) ? st : null;
}

export const CLIMATE_HISTORY: Record<string, number> = {
  temperature: 24, humidity: 24, vpd: 24, dli: 24, transpiration_rate: 24,
};

function trail(c: Ctx): [number, number][] {
  const temp = c.points("temperature", false);
  const rh = c.points("humidity", false);
  if (!temp.length || !rh.length) return [];
  const out: [number, number][] = [];
  let j = 0;
  // pair every temperature sample with the humidity valid at that time
  for (const [ts, tv] of temp) {
    while (j + 1 < rh.length && rh[j + 1][0] <= ts) j++;
    if (rh[j][0] <= ts) out.push([tv, rh[j][1]]);
  }
  return out;
}

function dliChart(c: Ctx): Tpl {
  const u = c.t.ui;
  const dp = dayPhases(c.grow.history?.day);
  const [lo, hi] = c.grow.dli_target;
  if (!c.has("dli") || c.num("dli") === null) {
    return html`<p class="empty">${u.missing_dli}. ${u.missing_dli_hint}</p>`;
  }
  const now = Date.now();
  const start = dp ? dp.on : now - 24 * 3600 * 1000;
  const end = dp ? Math.max(dp.off, now) : now;
  const pts = c.points("dli").filter(([t]) => t >= start);
  const areas: PlotArea[] = dp && lo != null && hi != null
    ? [{ label: u.dli_pace, points: [[dp.on, 0, 0], [dp.off, lo, hi]] }] : [];
  return html`<pg-plot zero .series=${[{ label: c.t.dli, color: SERIES.s4, points: pts, kind: "line" }]}
    .areas=${areas} .start=${start} .end=${end} .height=${200} unit="mol/m²" .decimals=${1} .lang=${c.lang}
    no-data=${u.missing_history}></pg-plot>`;
}

export function climateTab(c: Ctx): Tpl {
  const t = c.t;
  const u = t.ui;
  const tg = c.grow.targets;
  const lanes: Series[] = [
    { label: t.temperature, unit: "°C", color: SERIES.s2, points: c.points("temperature"), band: c.band("temp_day") },
    { label: t.humidity, unit: "%", color: SERIES.s3, points: c.points("humidity"), band: c.band("rh"), decimals: 0 },
    { label: t.vpd, unit: "kPa", color: SERIES.s5, points: c.points("vpd"), band: c.band("vpd"), decimals: 2 },
  ];
  const [start, end] = chartRange(lanes, 24);
  const temp = c.num("temperature");
  const rh = c.num("humidity");
  const now = Date.now();
  const co2 = c.num("co2");
  return html`
    ${climateAutomationCard(c)}
    <section class="readings wide">
      ${c.reading({ key: "temperature", label: t.temperature, value: temp, unit: "°C", band: c.band("temp_day") })}
      ${c.reading({ key: "humidity", label: t.humidity, value: rh, unit: "%", decimals: 0, band: c.band("rh") })}
      ${vpdReading(c)}
      ${c.reading({ key: "lvpd", label: t.lvpd, value: c.num("lvpd"), unit: "kPa", decimals: 2, band: c.band("vpd") })}
      ${c.has("co2") ? c.reading({ key: "co2", label: "CO₂", value: co2, unit: "ppm", decimals: 0,
        band: Array.isArray(tg.co2) ? [tg.co2[0], tg.co2[1]] : null, status: mapStatus(c, "co2_status"),
        missing: co2 === null ? { title: u.missing_co2 } : null }) : nothing}
      ${dliReading(c)}
      ${c.reading({ key: "brightness_pct", label: t.brightness, value: c.num("brightness_pct"), unit: "%", decimals: 0,
        sub: c.grow.brightness_target != null ? `${t.target} ${c.grow.brightness_target} %` : undefined })}
      ${c.reading({ key: "transpiration_rate", label: u.chart_transp.split(",")[0], value: c.num("transpiration_rate"),
        decimals: 0, missing: c.num("transpiration_rate") === null ? { title: u.missing_calibration, hint: u.missing_calibration_hint, tab: "settings" } : null })}
    </section>
    ${!c.has("co2") ? html`<p class="note wide">${u.missing_co2}</p>` : nothing}
    <section class="card">
      <h2>${u.vpd_map}</h2>
      <pg-vpd-map .band=${c.band("vpd")} .tempBand=${c.band("temp_day")} .trail=${trail(c)} .lang=${c.lang}
        .current=${temp !== null && rh !== null ? { t: temp, rh } : null}
        .labels=${{ zone: u.vpd_zone, humid: u.too_humid, dry: u.too_dry, now: u.now, trail: u.vpd_trail }}></pg-vpd-map>
    </section>
    <section class="card">
      <h2>${u.chart_climate}</h2>
      <pg-chart .series=${lanes} .start=${start} .end=${end} .lang=${c.lang} no-data=${u.missing_history}></pg-chart>
    </section>
    <section class="card">
      <h2>${u.chart_dli}</h2>
      ${dliChart(c)}
    </section>
    <section class="card">
      <h2>${u.chart_transp}</h2>
      <pg-plot .series=${[{ label: u.chart_transp.split(",")[0], color: SERIES.s3, points: c.points("transpiration_rate"), kind: "step" }]}
        .start=${now - 24 * 3600 * 1000} .end=${now} .height=${170} unit="g/h" .decimals=${0} .lang=${c.lang}
        no-data=${c.has("transpiration_rate") ? u.missing_history : u.missing_sensor}></pg-plot>
    </section>`;
}
