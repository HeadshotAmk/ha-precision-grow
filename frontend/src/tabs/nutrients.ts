import { html, nothing } from "lit";
import type { Series } from "../chart";
import "../confirm-button";
import { formValues, numberField, pressButton, toNumber, type Ctx, type Status, type Tpl } from "../ctx";
import { COLORS, chartRange, onSubmit } from "./common";
import { itemText, type MixResult } from "./mix-calculator";
import "./mix-calculator";

export const NUTRIENTS_HISTORY = { keys: ["ec", "ph"], hours: 24 * 7 };

const REC_STATUS: Record<string, Status> = {
  keep_ec: "optimal", increase_ec: "warning", reduce_ec: "warning", flush: "critical", check_roots: "critical",
};

function drainBlock(c: Ctx): Tpl {
  const t = c.t;
  const st = c.state("drain_last");
  const a = st?.attributes ?? {};
  if (!st || a.drain_pct == null) return nothing;
  return html`<div class="tiles">
    <div class="tile static"><span class="tlabel">${t.drain_last}</span>
      <span class="tval">${c.number(parseFloat(st.state), 0)} mL</span>
      <span class="tsub">${c.number(a.drain_pct, 0)} % ${t.drain_of_shot} (${c.number(a.shot_ml, 0)} mL)</span></div>
  </div>`;
}

function lastRunoff(c: Ctx): Tpl {
  const t = c.t;
  const st = c.state("nutrient_recommendation");
  const a = st?.attributes ?? {};
  if (!st || a.runoff_ec == null) {
    return html`<p class="muted">${t.no_data}</p>`;
  }
  const rec = st.state;
  return html`
    <div class="tiles">
      ${c.tile("nutrient_recommendation", t.recommendation, {
        value: t.recommendations[rec] ?? rec, status: REC_STATUS[rec], sub: c.date(a.ts),
      })}
      <div class="tile static"><span class="tlabel">${t.runoff_ec}</span>
        <span class="tval">${c.number(a.runoff_ec, 2)}</span>
        <span class="tsub">${t.target_ec} ${c.number(a.target_ec, 2)}</span></div>
      <div class="tile static"><span class="tlabel">${t.runoff_ph}</span>
        <span class="tval">${c.number(a.runoff_ph, 2)}</span>
        <span class="tsub">${t.trend}: ${t.trends[a.ph_trend] ?? a.ph_trend ?? "–"}</span></div>
      <div class="tile static"><span class="tlabel">${t.ec_vs_feed}</span>
        <span class="tval small">${t.trends[a.ec_trend] ?? a.ec_trend ?? "–"}</span></div>
    </div>
    ${drainBlock(c)}
    ${a.note ? html`<p class="muted">${t.note}: ${a.note}</p>` : nothing}`;
}

const FLUSH_STATUS: Record<string, Status> = {
  running: "warning", complete: "optimal", saucer_full: "warning", locked: "critical",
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

function flushCard(c: Ctx): Tpl {
  const t = c.t;
  const st = c.state("flush_status");
  if (!st) return nothing;
  const a = st.attributes;
  const running = !!a.active;
  const rec = a.recipe ?? {};
  const recommended = c.state("flush_recommended")?.state === "on";
  const reason = c.state("flush_recommended")?.attributes.reason;
  const runoff = (a.runoff_ml ?? []) as number[];
  return html`<div class="card">
    <h2>${t.flush_title}</h2>
    ${recommended ? html`<div class="alert critical">${t.flush_recommended}: ${t.flush_reasons[reason] ?? reason}</div>` : nothing}
    <div class="tiles">
      ${c.tile("flush_status", t.flush_status, { value: t.flush_states[st.state] ?? st.state, status: FLUSH_STATUS[st.state] })}
      ${running || runoff.length ? html`<div class="tile static"><span class="tlabel">${t.flush_runoff}</span>
        <span class="tval small">${runoff.map((v) => c.number(v ?? 0, 0)).join(" / ")} mL</span>
        <span class="tsub">${t.target} ${c.number(a.target_ml ?? 0, 0)} mL · ${a.shots ?? 0} ${t.flush_shots}</span></div>` : nothing}
    </div>
    <div class="actions">
      ${running
        ? pressButton(c, "stop_flush", t.flush_stop)
        : pressButton(c, "start_flush", t.flush_start, t.flush_start_q)}
    </div>
    ${rec.target_ec != null ? html`
      <h3>${t.flush_recipe}</h3>
      <div class="kv">
        <span>${t.target_ec}</span><b>${c.number(rec.target_ec, 2)} mS/cm (${t.feed} ${rec.feed_ec != null ? c.number(rec.feed_ec, 2) : "–"} − ${c.number(0.5, 1)})</b>
        <span>pH</span><b>${rec.ph_band?.[0]}–${rec.ph_band?.[1]}</b>
        <span>${t.flush_runoff_target}</span><b>${rec.runoff_target_pct} % = ${c.number(rec.runoff_target_ml ?? 0, 0)} mL</b>
        ${rec.mix ? html`<span>${c.number(rec.mix.volume_l, 1)} L</span>
          <b>CalMag ${c.number(rec.mix.calmag_ml)} · Micro ${c.number(rec.mix.micro_ml)} · Bloom ${c.number(rec.mix.bloom_ml)} mL</b>` : nothing}
      </div>
      ${(rec.notes ?? []).map((n: any) => html`<p class="muted">${itemText(t, n)}</p>`)}` : nothing}
    <div class="fields">${numberField(c, "saucer_volume_ml", t.saucer_volume)}</div>
  </div>`;
}

export function nutrientsTab(c: Ctx): Tpl {
  const t = c.t;
  const feed: Series[] = [
    { label: t.ec, unit: "mS/cm", color: COLORS.ec, points: c.points("ec"), decimals: 2 },
    { label: t.ph, unit: "", color: COLORS.ph, points: c.points("ph"), decimals: 2 },
  ];
  const [start, end] = chartRange(feed, NUTRIENTS_HISTORY.hours);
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
    return c.service("log_runoff", data);
  });

  return html`
    <div class="card">
      <h2>${t.feed}</h2>
      <div class="tiles">
        ${c.tile("ec", t.ec, { decimals: 2 })}
        ${c.tile("ph", t.ph, { decimals: 2 })}
      </div>
      <h3>${t.chart_feed}</h3>
      <pg-chart .series=${feed} .start=${start} .end=${end} .lang=${c.lang} no-data=${t.no_data}></pg-chart>
    </div>

    ${calculatorCard(c)}
    ${flushCard(c)}

    <div class="card">
      <h2>${t.last_runoff}</h2>
      ${lastRunoff(c)}
    </div>

    <div class="card">
      <h2>${t.log_runoff}</h2>
      <form @submit=${submit}>
        <label>${t.runoff_ec}<input name="runoff_ec" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
        <label>${t.runoff_ph}<input name="runoff_ph" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
        <label>${t.volume_ml}<input name="volume_ml" inputmode="decimal" pattern="[0-9]+([.,][0-9]+)?"></label>
        <label>${t.ppm}<input name="ppm" inputmode="decimal" pattern="[0-9]+([.,][0-9]+)?"></label>
        <label class="wide">${t.note}<input name="note" maxlength="200"></label>
        <button type="submit">${t.save}</button>
      </form>
    </div>`;
}
