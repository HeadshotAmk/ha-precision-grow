// Irrigation: automatic switches, steering state, the weight day per pot,
// night dryback and daily runoff inside their bands, dryback rates.

import { html, nothing } from "lit";
import { type Ctx, type Tpl, pressButton } from "../ctx";
import { onlyBucketFull } from "./todo";
import { fill } from "../i18n";
import "../plot";
import { SERIES, nightsChart, runoffDaysChart, weightChart, weightHistoryKeys } from "./charts";
import { drybackReading, lightOn, mapStatus, runoffReading, runoffTarget, shotsReading, timeOf } from "./overview";

export function irrigationHistory(c: { grow: { entities: Record<string, string>; pots?: unknown[] } }): Record<string, number> {
  const out: Record<string, number> = { dryback_rate: 24 };
  for (const k of weightHistoryKeys(c)) out[k] = 48;
  return out;
}

let selectedPot = 0;

export function toggle(c: Ctx, key: string, label: string, hint = "", extra: Tpl = nothing): Tpl {
  const id = c.grow.entities[key];
  const st = id ? c.hass.states[id] : undefined;
  if (!id || !st) return nothing;
  return html`<div class="row">
    <span>${label}${hint ? html`<small>${hint}</small>` : nothing}</span>${extra}
    <ha-switch .checked=${st.state === "on"} aria-label=${label}
      @change=${() => c.hass.callService("switch", "toggle", { entity_id: id })}></ha-switch>
  </div>`;
}

function steeringCard(c: Ctx): Tpl {
  const t = c.t;
  const u = t.ui;
  const locked = c.state("irrigation_locked")?.state === "on";
  const mode = c.state("steering_mode")?.state;
  const steer = c.state("steering_status")?.state;
  // after lights-off the plan belongs to the day that is over
  const planned = lightOn(c) === false ? null : timeOf(c, "last_shot_planned");
  const flow = c.num("flow_learned");
  return html`<section class="card wide">
    <h2>${t.steering}</h2>
    <div class="switches">
      ${toggle(c, "auto_irrigation", t.auto_irrigation, u.auto_irrigation_hint)}
      ${toggle(c, "auto_full", u.auto_full, u.auto_full_hint)}
      ${toggle(c, "irrigation_enabled", t.irrigation_enabled, u.irrigation_enabled_hint,
        locked ? html`<span class="badge critical">${onlyBucketFull(c) ? u.emergency_only : t.irrigation_locked}</span>` : nothing)}
    </div>
    <p class="muted">${u.work_hint}</p>
    <div class="readings three">
      ${drybackReading(c)}
      ${c.reading({ key: "p3_dryback", label: t.p3_dryback, value: c.num("p3_dryback"), unit: "%",
        band: c.band("dryback_p3"), status: mapStatus(c, "dryback_status"),
        missing: c.num("p3_dryback") === null ? { title: u.missing_nights } : null })}
      ${runoffReading(c)}
      ${shotsReading(c)}
      ${c.reading({ key: "last_shot_planned", label: t.last_shot_planned, text: planned ?? undefined,
        missing: planned ? null : { title: u.planned_none } })}
      ${c.reading({ key: "drain_last", label: t.drain_last, value: c.num("drain_last"), decimals: 0,
        sub: c.num("drain_today_pct") !== null ? fill(u.drain_today, { v: c.number(c.num("drain_today_pct")!, 0) }) : undefined })}
      ${c.reading({ key: "steering_mode", label: t.steering_mode, text: mode ? t.modes[mode] ?? mode : undefined })}
      ${c.reading({ key: "steering_status", label: t.steering_status,
        text: steer ? t.steering_states[steer] ?? steer : undefined,
        status: steer === "wilting" || steer === "shot_missing" ? "critical" : steer === "ok" ? "ok" : steer ? "warning" : undefined })}
      ${c.reading({ key: "flow_learned", label: t.flow_learned, value: flow, decimals: 0,
        missing: flow === null ? { title: u.flow_unlearned, hint: u.flow_hint } : null })}
      ${c.num("runoff_bucket") !== null ? c.reading({ key: "runoff_bucket", label: u.bucket,
        value: c.num("runoff_bucket"), unit: "%", decimals: 0, band: [0, 75],
        status: (c.num("runoff_bucket") ?? 0) >= 85 ? "critical" : (c.num("runoff_bucket") ?? 0) >= 75 ? "warning" : undefined,
        sub: fill(u.bucket_sub, { l: c.number(c.state("runoff_bucket")?.attributes.liters ?? 0, 1) }) }) : nothing}
    </div>
    ${c.num("runoff_bucket") !== null ? html`<div class="actions">${pressButton(c, "bucket_emptied", u.bucket_emptied)}</div>` : nothing}
  </section>`;
}

function potSwitch(c: Ctx): Tpl {
  const pots = c.grow.pots ?? [];
  if (pots.length < 2) return nothing;
  if (selectedPot >= pots.length) selectedPot = 0;
  return html`<div class="potsel" role="tablist" aria-label=${c.t.ui.pot}>
    ${pots.map((p, i) => html`<button role="tab" aria-selected=${i === selectedPot}
      class=${i === selectedPot ? "on" : ""} @click=${() => { selectedPot = i; c.refresh(); }}>${p.name}</button>`)}
  </div>`;
}

function potsTable(c: Ctx): Tpl {
  const pots = c.grow.pots ?? [];
  if (pots.length < 2) return nothing;
  const t = c.t;
  const n = (v: number | null, d = 0, unit = "") => (v == null ? "–" : `${c.number(v, d)}${unit}`);
  const signed = (v: number | null | undefined) => (v == null ? "–" : `${v > 0 ? "+" : ""}${c.number(v, 0)} g`);
  return html`<table class="tbl pots">
    <thead><tr><th>${t.ui.pot}</th><th>${t.weight}</th><th>${t.dryback}</th><th>${t.runoff_today}</th><th>${t.ui.fc}</th><th>${t.ui.plant_est}</th></tr></thead>
    <tbody>${pots.map((p) => html`<tr>
      <td>${p.name}</td>
      <td data-label=${t.weight}>${p.on_scale === false ? t.ui.pot_off : n(p.weight, 0, " g")}</td>
      <td data-label=${t.dryback}>${n(p.dryback_pct, 1, " %")}</td>
      <td data-label=${t.runoff_today}>${n(p.runoff_today_pct, 1, " %")}</td>
      <td data-label=${t.ui.fc}>${n(p.field_capacity, 0, " g")}</td>
      <td data-label=${t.ui.plant_est}>${signed(p.plant_g)}</td></tr>`)}</tbody>
  </table>
  ${pots.some((p) => p.plant_g != null) ? html`<p class="muted">${t.ui.plant_est_hint}</p>` : nothing}`;
}

function ratesCard(c: Ctx): Tpl {
  const u = c.t.ui;
  const r = c.grow.dryback_rates ?? {};
  const has = ["day", "night", "p0"].some((k) => r[k] != null);
  const pts = c.points("dryback_rate");
  const now = Date.now();
  const rate = (k: string, label: string) => c.reading({
    label, value: r[k] ?? null, unit: "%/h", decimals: 1, fixed: true,
    missing: r[k] == null ? { title: u.missing_rates } : null,
  });
  return html`<section class="card wide">
    <h2>${u.chart_rates}</h2>
    ${has ? html`<div class="readings three">${rate("day", u.rate_day)}${rate("night", u.rate_night)}${rate("p0", u.rate_p0)}</div>
      <p class="muted">${u.rates_hint}</p>` : html`<p class="empty">${u.missing_rates}</p>`}
    <h3>${u.chart_rate_24h}</h3>
    <pg-plot .series=${[{ label: u.rate, color: SERIES.s1, points: pts, kind: "step" }]}
      .start=${now - 24 * 3600 * 1000} .end=${now} .height=${150} unit="%/h" .decimals=${1} .lang=${c.lang}
      no-data=${c.has("dryback_rate") ? u.missing_history : c.absent("dryback_rate").title}></pg-plot>
  </section>`;
}

export function irrigationTab(c: Ctx): Tpl {
  const u = c.t.ui;
  const pots = c.grow.pots ?? [];
  const pot = pots.length > 1 ? Math.min(selectedPot, pots.length - 1) : 0;
  const band = c.band("dryback_p3");
  const rtarget = runoffTarget(c);
  return html`
    ${steeringCard(c)}
    <section class="card wide">
      <div class="cardhead"><h2>${u.chart_weight}</h2>${potSwitch(c)}</div>
      ${weightChart(c, pot, 280, pots.length > 1)}
      ${potsTable(c)}
    </section>
    <section class="card">
      <h2>${u.chart_nights}</h2>
      ${band ? html`<p class="muted">${fill(u.target_band, { lo: c.number(band[0], 0), hi: c.number(band[1], 0), unit: "%" })}</p>` : nothing}
      ${nightsChart(c)}
    </section>
    <section class="card">
      <h2>${u.chart_runoff_days}</h2>
      ${rtarget ? html`<p class="muted">${rtarget}</p>` : nothing}
      ${runoffDaysChart(c)}
    </section>
    ${ratesCard(c)}`;
}
