// Settings tab: everything the integration lets you set or calibrate.

import { html, nothing } from "lit";
import { keyed } from "lit/directives/keyed.js";
import "../confirm-button";
import { formValues, numberField, pressButton, selectApply, timeField, toNumber, type Ctx, type Tpl } from "../ctx";
import { fill } from "../i18n";
import { repotCard, repotStart } from "./repot";

/** Phases before flowering: afterwards the 12/12 switch has nothing left to do. */
const VEG_PHASES = ["seedling", "clone", "veg"];

function sourceValue(c: Ctx, sourceKey: string, decimals = 0): string {
  const id = c.grow.sources?.[sourceKey];
  const st = id ? c.hass.states[id] : undefined;
  if (!st) return "–";
  const v = parseFloat(st.state);
  if (!isFinite(v)) return st.state;
  const unit = st.attributes.unit_of_measurement ?? "";
  return `${c.number(v, decimals)} ${unit}`.trim();
}

function stored(c: Ctx, key: string, unit: string, decimals = 0): string {
  const v = c.grow.calibration?.[key];
  return v == null ? "–" : `${c.number(v, decimals)} ${unit}`;
}

function lightCard(c: Ctx): Tpl {
  const t = c.t;
  return html`<div class="card">
    <h2>${t.settings_light}</h2>
    <div class="fields">
      ${timeField(c, "lights_on", t.lights_on)}
      ${numberField(c, "photoperiod_hours", t.photoperiod)}
      ${numberField(c, "flower_photoperiod", t.flower_photoperiod)}
    </div>
    ${c.grow.sources?.sensor_ppfd ? html`<p class="muted">${t.ui.par_mapped}</p>` : html`
    <h3>${t.ppfd_calibration}</h3>
    <p class="muted">${t.ppfd_hint}</p>
    <div class="fields">
      ${numberField(c, "ppfd_at_full", t.ppfd_at_full)}
      ${numberField(c, "ppfd_ref_distance", t.ppfd_ref_distance)}
      ${numberField(c, "light_distance", t.light_distance)}
      ${numberField(c, "ppfd_manual", t.ppfd_manual, { hint: t.ui.zero_off })}
    </div>`}
  </div>`;
}

function phaseCard(c: Ctx): Tpl {
  const t = c.t;
  const due = c.state("flower_switch_due")?.state === "on";
  return html`<div class="card">
    <h2>${t.settings_phase}</h2>
    ${selectApply(c, "phase_select", t.phase_now, t.phases, t.confirm_phase)}
    <div class="actions">${pressButton(c, "advance_phase", t.advance_phase, t.confirm_advance)}</div>
    ${VEG_PHASES.includes(c.grow.phase) ? html`<h3>${t.flower_switch}</h3>
    ${due ? html`<div class="alert info">${t.flower_switch_due}</div>` : nothing}
    <div class="actions">
      ${pressButton(c, "confirm_flower", t.confirm_flower, t.confirm_flower_q)}
      ${pressButton(c, "postpone_flower", t.postpone_flower)}
    </div>
    <div class="fields">${numberField(c, "flower_postpone_days", t.postpone_days)}</div>` : nothing}
  </div>`;
}

let calPot = 0;

/** One pot at a time: empty pot, substrate, full pot, each with its state. */
function potCalibration(c: Ctx): Tpl {
  const t = c.t;
  const u = t.ui;
  const pots = c.grow.pots ?? [];
  if (!pots.length) return nothing;
  if (calPot >= pots.length) calPot = 0;
  const p = pots[calPot];
  const now = g(c, p.raw_weight);
  const own = (p.coco_g ?? 0) + (p.perlite_g ?? 0) > 0;
  const measured = p.fc_measured === true;
  const auto = c.state("auto_full")?.state === "on";
  const step = (name: "empty" | "full") => () => c.service("calibrate_pot", { pot: p.index, step: name });
  const submit = async (ev: Event) => {
    ev.preventDefault();
    const v = formValues(ev.target as HTMLFormElement);
    const coco = toNumber(v.coco_g);
    if (coco !== undefined) await c.service("set_substrate", { pot: p.index, coco_g: coco, perlite_g: toNumber(v.perlite_g) ?? 0 });
  };
  const num = "[0-9]+([.,][0-9]+)?";
  return html`
    ${pots.length > 1 ? html`<div class="potsel cal" role="tablist" aria-label=${t.cal_pot}>
      ${pots.map((q, i) => html`<button role="tab" aria-selected=${i === calPot} class=${i === calPot ? "on" : ""}
        @click=${() => { calPot = i; c.refresh(); }}>${q.name}
        <small>${fill(u.cal_summary, { fc: g(c, q.field_capacity), dry: g(c, q.dry_weight) })}</small></button>`)}
    </div>` : html`<p class="muted">${fill(u.cal_summary, { fc: g(c, p.field_capacity), dry: g(c, p.dry_weight) })}</p>`}
    <p class="muted">${fill(u.cal_now, { w: now })}</p>
    ${keyed(p.index, html`<ol class="steps">
      <li class=${p.empty_g != null ? "done" : ""}>
        <span class="stitle">${u.cal_empty_title}</span>
        <p class="muted">${u.cal_empty_hint}</p>
        <span class="state">${p.empty_g != null ? fill(u.cal_stored, { v: g(c, p.empty_g) }) : u.cal_open}</span>
        <div class="actions"><pg-confirm-button label=${u.empty_pot} confirm-label=${fill(u.cal_empty_q, { pot: p.name, w: now })}
          @confirmed=${step("empty")}></pg-confirm-button></div>
      </li>
      <li class=${p.substrate_g ? "done" : ""}>
        <span class="stitle">${u.cal_substrate_title}</span>
        <p class="muted">${u.cal_substrate_hint}</p>
        <span class="state">${!p.substrate_g ? u.cal_open
          : fill(own ? u.cal_stored : u.cal_stored_all, { v: g(c, p.substrate_g) })}</span>
        <form @submit=${submit}>
          <label>${u.coco}<input name="coco_g" inputmode="decimal" required pattern=${num} value=${p.coco_g ?? ""}></label>
          <label>${u.perlite}<input name="perlite_g" inputmode="decimal" pattern=${num} value=${p.perlite_g ?? ""}></label>
          <button type="submit">${t.save}</button>
        </form>
      </li>
      <li class=${measured ? "done" : ""}>
        <span class="stitle">${u.cal_full_title}</span>
        <p class="muted">${u.cal_full_hint}</p>
        <span class="state">${measured ? fill(u.cal_stored, { v: g(c, p.field_capacity) })
          : auto && p.dry_weight != null ? u.fc_learned : u.cal_open}</span>
        <div class="actions"><pg-confirm-button label=${t.save_fc} confirm-label=${fill(u.cal_full_q, { pot: p.name, w: now })}
          @confirmed=${step("full")}></pg-confirm-button></div>
      </li>
    </ol>`)}`;
}

function g(c: Ctx, v: number | null | undefined): string {
  return v == null ? "–" : `${c.number(v, 0)} g`;
}

/** Bucket size, estimated level and "emptied" in one row. */
function bucketRow(c: Ctx): Tpl {
  const u = c.t.ui;
  const pct = c.num("runoff_bucket");
  return html`<div class="inline">
      ${numberField(c, "runoff_bucket_l", u.bucket_size)}
      ${pct === null ? nothing : html`<span class="state">${fill(u.bucket_level, {
        p: c.number(pct, 0), l: c.number(c.state("runoff_bucket")?.attributes.liters ?? 0, 1) })}</span>
        ${pressButton(c, "bucket_emptied", u.bucket_emptied)}`}
    </div>
    <p class="muted">${u.bucket_size_hint}</p>`;
}

function calibrationCard(c: Ctx): Tpl {
  const t = c.t;
  const hasReservoir = !!c.grow.sources?.sensor_reservoir;
  const hasWeight = !!c.grow.sources?.sensor_weight;
  return html`<div class="card">
    <h2>${t.settings_calibration}</h2>
    ${hasReservoir ? html`
      <h3>${t.cal_reservoir}</h3>
      <p class="muted">${t.cal_res_hint}</p>
      <div class="kv">
        <span>${t.measured_now}</span><b>${sourceValue(c, "sensor_reservoir")}</b>
        <span>${t.res_empty} ${t.stored}</span><b>${stored(c, "res_dist_empty", "mm")}</b>
        <span>${t.res_full} ${t.stored}</span><b>${stored(c, "res_dist_full", "mm")}</b>
      </div>
      <div class="actions">
        ${pressButton(c, "cal_res_empty", t.save_empty, `${t.res_empty}: ${sourceValue(c, "sensor_reservoir")}?`)}
        ${pressButton(c, "cal_res_full", t.save_full, `${t.res_full}: ${sourceValue(c, "sensor_reservoir")}?`)}
      </div>` : nothing}
    ${repotStart(c)}
    ${hasWeight ? html`${c.grow.repot ? nothing : html`<h3>${t.cal_pot}</h3>${potCalibration(c)}`}
      <h3>${t.ui.bucket}</h3>${bucketRow(c)}` : nothing}
    <h3>${t.lvpd}</h3>
    <div class="fields">${numberField(c, "leaf_offset", t.leaf_offset, { hint: t.leaf_hint })}</div>
  </div>`;
}

/** Hard limits: derived from pot size and flow, only shown on demand. */
function safetyCard(c: Ctx): Tpl {
  const t = c.t;
  const u = t.ui;
  const set = c.grow.safety_overrides ?? [];
  const limit = (key: string, label: string) =>
    numberField(c, key, label, { hint: set.includes(key) ? u.limit_manual : u.limit_auto });
  return html`<div class="card">
    <h2>${t.irrigation}</h2>
    <div class="fields">
      ${numberField(c, "dripper_flow_ml_min", t.dripper_flow, { hint: t.dripper_flow_hint })}
    </div>
    <details>
      <summary>${u.expert_limits}</summary>
      <p class="muted">${t.safety_hint}</p>
      <div class="fields">
        ${limit("max_shot_seconds", t.max_shot_seconds)}
        ${limit("max_shots_per_day", t.max_shots_per_day)}
        ${limit("max_daily_runtime_min", t.max_daily_runtime)}
        ${limit("max_saturation_pct", t.max_saturation)}
      </div>
      ${set.length ? html`<div class="actions"><button class="action primary"
        @click=${() => c.service("reset_safety_limits", {})}>${u.limits_reset}</button></div>` : nothing}
    </details>
  </div>`;
}

function growCard(c: Ctx): Tpl {
  const t = c.t;
  return html`<div class="card">
    <h2>${t.settings_grow}</h2>
    <div class="fields">
      ${c.grow.repot ? nothing : numberField(c, "container_size_ml", t.container_size)}
      ${numberField(c, "tank_volume_l", t.tank_volume)}
      ${numberField(c, "power_price", t.power_price)}
    </div>
  </div>`;
}

function toolsCard(c: Ctx): Tpl {
  const t = c.t;
  const hasPump = !!c.grow.sources?.device_pump;
  const test = c.state("test_status");
  return html`<div class="card">
    <h2>${t.settings_tools}</h2>
    ${test && test.state !== "unknown" ? html`<div class="kv">
      <span>${t.test_result}</span><b>${t.test_states[test.state] ?? test.state}</b></div>` : nothing}
    <div class="actions">
      ${pressButton(c, "test_setup", t.test_setup, t.confirm_test_setup)}
      ${pressButton(c, "test_pump", t.test_pump, t.confirm_test_pump, !hasPump)}
      ${hasPump ? nothing : html`<span class="muted">${t.no_pump}</span>`}
    </div>
    <div class="actions">
      ${pressButton(c, "export_csv", t.export_csv)}
      ${pressButton(c, "mute_alerts", t.mute_alerts)}
    </div>
    ${c.grow.sources?.sensor_weight || c.grow.sources?.sensor_vwc ? html`<h3>${t.reset_dryback}</h3>
    <p class="muted">${t.ui.reset_dryback_hint}</p>
    <div class="actions">${pressButton(c, "reset_dryback", t.reset_dryback, `${t.reset_dryback}?`)}</div>` : nothing}
    <div class="actions isolated">
      ${pressButton(c, "archive_grow", t.archive_grow, t.confirm_archive)}
    </div>
  </div>`;
}

export function settingsTab(c: Ctx): Tpl {
  return html`${repotCard(c)}<div class="cols wide">
    <div class="col">${lightCard(c)}${calibrationCard(c)}${growCard(c)}</div>
    <div class="col">${phaseCard(c)}${safetyCard(c)}${toolsCard(c)}</div>
  </div>`;
}
