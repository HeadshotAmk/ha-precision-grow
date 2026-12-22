import { html, nothing } from "lit";
import type { Series } from "../chart";
import "../confirm-button";
import { numberField, pressButton, type Ctx, type Status, type Tpl } from "../ctx";
import { fill } from "../i18n";
import { chartRange } from "./common";
import { SERIES } from "./charts";
import { flushAfter, flushAfterText, flushWaiting } from "./todo";
import { itemText, type MixResult } from "./mix-calculator";
import "./mix-calculator";
import { mixPhBand, tankCard } from "./tank-form";

export const NUTRIENTS_HISTORY: Record<string, number> = { ec: 24 * 7, ph: 24 * 7 };

const FLUSH_STATUS: Record<string, Status> = {
  running: "warning", wait_pump: "warning", wait_tank: "warning", complete: "optimal", saucer_full: "warning", locked: "critical",
  lights_off: "warning", max_shots: "warning",
};

function calculatorCard(c: Ctx): Tpl {
  const t = c.t;
  const st = c.state("mix_micro_ml");
  if (!st) return nothing;
  const a = st.attributes;
  const tgt = c.state("mix_target_ec");
  const exp = c.state("mix_expected_ec");
  const num = (key: string) => c.num(key) ?? 0;
  // Initial result from the mix sensors (refill volume); the form recalculates
  const initial: MixResult | null = a.stage ? {
    stage: a.stage, volume_l: a.volume_l, volume_source: a.volume_source,
    target_ec: num("mix_target_ec"), target_reason: tgt?.attributes.reason,
    expected_ec: num("mix_expected_ec"), dose_pct: a.dose_pct,
    micro_ml: num("mix_micro_ml"), bloom_ml: num("mix_bloom_ml"), calmag_ml: num("mix_calmag_ml"),
    ec_per_mlpl: exp?.attributes.ec_per_mlpl,
    order: a.order ?? [], warnings: a.warnings ?? [], notes: a.notes ?? [],
  } : null;
  return html`<div class="card">
    <h2>${t.mix_title}</h2>
    <pg-mix-calculator .hass=${c.hass} .t=${t} entry-id=${c.grow.entry_id} lang=${c.lang}
      .initial=${initial}></pg-mix-calculator>
    <h3>${t.mix_water}</h3>
    <div class="fields">
      ${numberField(c, "tap_water_ec", t.tap_ec)}
      ${numberField(c, "tap_hardness_dh", t.tap_hardness, { hint: t.tap_hardness_hint })}
      ${numberField(c, "final_flush_days", t.final_flush_days)}
    </div>
  </div>`;
}

/** Status line of the open flush follow-up, with its numbers. */
export function flushAfterStatus(c: Ctx): Tpl {
  const check = flushAfter(c);
  if (!check) return nothing;
  const { title, why } = flushAfterText(c, check);
  return html`<p role="status">${title ? html`<b>${title}.</b> ` : nothing}${why}</p>`;
}

/** The guide "measuring after the flush", folded unless ``open``. */
export function flushAfterGuide(c: Ctx, open = false): Tpl {
  return html`<details ?open=${open}>
    <summary>${c.t.flush_after_title}</summary>
    <ul>${c.t.flush_after_guide.map((line) => html`<li>${line}</li>`)}</ul>
  </details>`;
}

function flushCard(c: Ctx): Tpl {
  const t = c.t;
  const st = c.state("flush_status");
  if (!st) return nothing;
  const a = st.attributes;
  const running = !!a.active;
  const waiting = flushWaiting(c);
  const rec = a.recipe ?? {};
  const recommended = c.state("flush_recommended")?.state === "on";
  const reason = c.state("flush_recommended")?.attributes.reason;
  const runoff = (a.runoff_ml ?? []) as number[];
  return html`<div class="card">
    <h2>${t.flush_title}</h2>
    ${recommended ? html`<div class="alert critical">${t.flush_recommended}: ${t.flush_reasons[reason] ?? reason}</div>` : nothing}
    ${flushAfterStatus(c)}
    <div class="tiles">
      ${c.tile("flush_status", t.flush_status, { value: t.flush_states[st.state] ?? st.state, status: FLUSH_STATUS[st.state] })}
      ${running || runoff.length ? html`<div class="tile static"><span class="tlabel">${t.flush_runoff}</span>
        <span class="tval small">${runoff.map((v) => c.number(v ?? 0, 0)).join(" / ")} mL</span>
        <span class="tsub">${fill(t.flush_applied, { ml: c.number(a.applied_ml ?? 0, 0), of: c.number(a.target_ml ?? 0, 0) })} · ${a.shots ?? 0} ${t.flush_shots}</span></div>` : nothing}
    </div>
    ${running || waiting ? nothing : html`<div class="fields">${numberField(c, "flush_volume_ml", t.flush_volume, {
      hint: rec.recommended_ml ? fill(t.flush_volume_hint, { ml: c.number(rec.recommended_ml, 0), p: rec.runoff_target_pct }) : undefined })}</div>`}
    ${waiting ? nothing : html`<div class="actions">
      ${running ? pressButton(c, "stop_flush", t.flush_stop) : pressButton(c, "start_flush", t.flush_start)}
    </div>`}
    ${rec.target_ec != null ? html`
      <h3>${t.flush_recipe}</h3>
      <div class="kv">
        <span>${t.target_ec}</span><b>${c.number(rec.target_ec, 2, true)} mS/cm (${t.feed} ${rec.feed_ec != null ? c.number(rec.feed_ec, 2, true) : "–"} − ${c.number(0.5, 1)})</b>
        <span>pH</span><b>${rec.ph_band ? `${c.number(rec.ph_band[0], 1, true)}–${c.number(rec.ph_band[1], 1, true)}` : "–"}</b>
        ${rec.mix ? html`<span>${t.flush_need}</span>
          <b>${fill(t.flush_need_value, { l: c.number(rec.mix.volume_l, 1), n: c.grow.runoff_slots?.length ?? 1 })}</b>
          <span>${t.flush_mix}</span>
          <b>CalMag ${c.number(rec.mix.calmag_ml)} · Micro ${c.number(rec.mix.micro_ml)} · Bloom ${c.number(rec.mix.bloom_ml)} mL</b>` : nothing}
      </div>
      ${(rec.notes ?? []).filter((n: any) => n.key !== "flush_ph").map((n: any) => html`<p class="muted">${itemText(t, n, c.lang)}</p>`)}` : nothing}
    ${flushAfterGuide(c)}
  </div>`;
}

export function nutrientsTab(c: Ctx): Tpl {
  const t = c.t;
  const feed: Series[] = [
    { label: t.ec, unit: "mS/cm", color: SERIES.s1, points: c.points("ec"), decimals: 2 },
    { label: t.ph, unit: "", color: SERIES.s2, points: c.points("ph"), decimals: 2 },
  ];
  const [start, end] = chartRange(feed, 24 * 7);
  // targets of the calculator: EC of the next fill, pH band of the last mixing step
  const ecTarget = c.num("mix_target_ec");
  return html`
    <div class="cols wide"><div class="col">
    <div class="card">
      <h2>${t.feed}</h2>
      <div class="readings">
        ${c.reading({ key: "ec", label: t.ec, value: c.num("ec"), decimals: 2,
          sub: ecTarget ? `${t.target} ${c.number(ecTarget, 2, true)}` : undefined })}
        ${c.reading({ key: "ph", label: t.ph, value: c.num("ph"), decimals: 2, unit: "",
          band: mixPhBand(c) })}
      </div>
      <h3>${t.chart_feed}</h3>
      <pg-chart .series=${feed} .start=${start} .end=${end} .lang=${c.lang} no-data=${t.no_data}></pg-chart>
    </div>

    ${tankCard(c)}

    ${flushCard(c)}
    </div><div class="col">
    ${calculatorCard(c)}
    </div></div>`;
}
