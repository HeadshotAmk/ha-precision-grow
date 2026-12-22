// "To do": pending actions from binary sensors, recommendations and alerts,
// most urgent first, each with the one action that resolves it.

import { html, nothing, type TemplateResult } from "lit";
import "../confirm-button";
import { pressButton, type Ctx, type Tpl } from "../ctx";
import { alertText, fill, type Alert } from "../i18n";
import { climateNeedsAttention, climateStatusText } from "./climate";

type Severity = "critical" | "warning" | "info";

interface Todo {
  severity: Severity;
  title: string;
  why?: string;
  action?: Tpl;
  covers?: string[];
  /** The automation already works on it: shown apart, not counted as a task. */
  auto?: boolean;
}

const RANK: Record<Severity, number> = { critical: 0, warning: 1, info: 2 };

function on(c: Ctx, key: string): boolean {
  return c.state(key)?.state === "on";
}

function goButton(c: Ctx, tab: string, label: string): TemplateResult {
  return html`<button class="action" @click=${() => c.goTab(tab)}>${label}</button>`;
}

function refillMix(c: Ctx): string | undefined {
  const st = c.state("mix_micro_ml");
  const a = st?.attributes;
  if (!a?.volume_l) return undefined;
  return fill(c.t.ui.todo_refill_mix, {
    l: c.number(a.volume_l, 1),
    c: c.number(c.num("mix_calmag_ml") ?? 0, 1),
    m: c.number(c.num("mix_micro_ml") ?? 0, 1),
    b: c.number(c.num("mix_bloom_ml") ?? 0, 1),
  });
}

/** The flush waits for the pump: into the flush solution, or back into the tank. */
export function flushWaiting(c: Ctx): string | null {
  const s = c.state("flush_status")?.state;
  return s === "wait_pump" || s === "wait_tank" ? s : null;
}

export interface FlushCheck {
  step: "measure_direct" | "direct_ok" | "direct_high" | "measure_next" | "next_ok" | "high_tank" | "high_pot";
  runoff_ec: number | null;
  given_ec: number | null;
  tank_ec: number | null;
  target_ec: number | null;
}

/** Open follow-up of the last flush (measure twice, then what to do). */
export function flushAfter(c: Ctx): FlushCheck | null {
  return c.state("flush_status")?.attributes.check ?? null;
}

/** Title and explanation of a follow-up step; the "ok" steps have no title. */
export function flushAfterText(c: Ctx, check: FlushCheck): { title?: string; why: string } {
  const texts: { title?: string; why: string } = c.t.flush_after[check.step];
  const why = check.step === "high_pot" && check.tank_ec == null ? c.t.flush_after.high_pot.why_no_tank : texts.why;
  const ec = (v: number | null) => (v == null ? "–" : c.number(v, 2, true));
  return { title: texts.title, why: fill(why, {
    runoff: ec(check.runoff_ec), given: ec(check.given_ec), tank: ec(check.tank_ec), target: ec(check.target_ec),
  }) };
}

/** The full runoff bucket is the only lock: emergency shots still run. */
export function onlyBucketFull(c: Ctx): boolean {
  const reasons = (c.state("irrigation_locked")?.attributes.reasons ?? []) as string[];
  return reasons.length === 1 && reasons[0] === "bucket_full";
}

/** Plant work runs: the header shows it in red and carries the "done" button. */
export function workActive(c: Ctx): boolean {
  return !!c.grow.work || c.state("steering_status")?.state === "plant_work";
}

export function todos(c: Ctx): Todo[] {
  const t = c.t;
  const u = t.ui;
  const out: Todo[] = [];
  const steer = c.state("steering_status")?.state;

  if (steer === "wilting") {
    out.push({ severity: "critical", title: u.todo_wilting, why: u.todo_wilting_why, covers: ["wilting"],
      action: html`<button class="action" @click=${() => c.goTab("irrigation")}>${u.details}</button>` });
  }
  const reasons = (c.state("irrigation_locked")?.attributes.reasons ?? []) as string[];
  // pauses are no lock: a pot taken out has its own entry, plant work the red header
  const locks = reasons.filter((r) => r !== "pot_off" && r !== "plant_work" && r !== "repot" && r !== "flush_pump");
  if (on(c, "irrigation_locked") && (locks.length || !reasons.length) && !onlyBucketFull(c)) {
    out.push({ severity: "critical", title: u.locked, covers: ["irrigation_locked"],
      why: locks.map((r) => t.lock_reasons[r] ?? r).join(", "),
      action: html`<button class="action" @click=${() => c.moreInfo("irrigation_locked")}>${u.details}</button>` });
  }
  // The alert, not the raw status: it does not flicker at the threshold
  const active = ((c.state("alert_level")?.attributes.items ?? []) as Alert[]).map((a) => a.key);
  const res = active.includes("reservoir_critical") ? "critical" : active.includes("reservoir_low") ? "low" : undefined;
  if (res) {
    out.push({ severity: res === "critical" ? "critical" : "warning", title: u.todo_refill, why: refillMix(c),
      covers: ["reservoir_low", "reservoir_critical"], action: goButton(c, "nutrients", u.go_nutrients) });
  }
  if (steer === "needs_calibration") {
    out.push({ severity: "warning", title: u.todo_calibrate, why: u.todo_calibrate_why,
      covers: ["steering_needs_calibration"], action: goButton(c, "settings", u.go_settings) });
  }
  if (on(c, "flush_recommended") && !flushWaiting(c) && c.state("flush_status")?.state !== "running") {
    const reason = c.state("flush_recommended")?.attributes.reason;
    out.push({ severity: "warning", title: u.todo_flush, why: t.flush_reasons[reason] ?? reason,
      action: goButton(c, "nutrients", u.go_flush) });
  }
  if (on(c, "phase_switch_due")) {
    const a = c.state("phase_switch_due")?.attributes ?? {};
    const seedling = c.grow.phase === "seedling";
    out.push({
      severity: "info",
      title: seedling ? u.todo_seedling : fill(u.todo_phase, { to: t.phases[a.switch_to] ?? a.switch_to ?? "" }),
      why: fill(u.todo_phase_why, { phase: t.phases[c.grow.phase] ?? c.grow.phase }),
      covers: ["phase_switch_due"],
      action: pressButton(c, "advance_phase", t.advance_phase, t.confirm_advance),
    });
  }
  if (on(c, "flower_switch_due")) {
    out.push({ severity: "info", title: u.todo_flower, why: u.todo_flower_why, covers: ["flower_switch_due", "short_day_detected"],
      action: html`${pressButton(c, "confirm_flower", t.confirm_flower, t.confirm_flower_q)}
        ${pressButton(c, "postpone_flower", t.postpone_flower)}` });
  }
  const check = flushAfter(c);
  // the follow-up of a flush says what to measure and when: no generic runoff entry beside it
  const flushMeasuring = !!check && ["measure_direct", "direct_ok", "direct_high", "measure_next"].includes(check.step);
  if (check) {
    const { title, why } = flushAfterText(c, check);
    if (title) {
      const measure = check.step === "measure_direct" || check.step === "measure_next";
      out.push({ severity: measure ? "info" : "warning", title, why,
        action: measure ? goButton(c, "rootzone", u.go_rootzone)
          : check.step === "high_pot" ? goButton(c, "irrigation", u.details)
          : goButton(c, "nutrients", u.go_nutrients) });
    }
  }
  const rec = c.state("rootzone_recommendation")?.state;
  if ((rec === "log_runoff" || rec === "log_fresh_runoff") && !flushMeasuring) {
    out.push({ severity: "info", title: rec === "log_runoff" ? u.todo_runoff : u.todo_fresh_runoff,
      why: rec === "log_runoff" ? u.todo_runoff_why : u.todo_fresh_runoff_why,
      action: goButton(c, "rootzone", u.go_rootzone) });
  } else if (rec === "no_runoff") {
    out.push({ severity: "warning", title: fill(u.todo_no_runoff, { days: c.num("days_without_runoff") ?? "" }),
      why: u.todo_no_runoff_why, covers: ["no_runoff"], action: goButton(c, "irrigation", u.details) });
  }
  const climate = climateNeedsAttention(c);
  if (climate) {
    out.push({
      severity: climate === "sensor_error" ? "critical" : climate === "water_less" ? "info" : "warning",
      title: t.climate_states[climate] ?? climate,
      why: climate === "water_less" ? u.todo_water_less_why : u.todo_climate_why,
      covers: [`climate_${climate}`],
      action: goButton(c, "climate", u.go_climate),
    });
  }
  const tr = c.state("next_training_event");
  const inDays = tr?.attributes.in_days;
  if (tr && tr.state !== "unknown" && tr.state !== "unavailable" && inDays != null && inDays <= 1) {
    out.push({ severity: "info", covers: [],
      title: fill(u.todo_training, { what: t.training[tr.state] ?? tr.state, when: inDays <= 0 ? t.today : u.tomorrow }),
      action: html`<button class="action" @click=${() => c.goTab("log")}>${u.details}</button>` });
  }

  const covered = new Set([...out.flatMap((o) => o.covers ?? []), "plant_work", "repot", "flush_wait_pump", "flush_wait_tank",
    ...(c.grow.repot ? ["steering_needs_calibration"] : [])]);
  const alerts = (c.state("alert_level")?.attributes.items ?? []) as Alert[];
  for (const a of alerts) {
    if (a.key && covered.has(a.key)) continue;
    out.push({ severity: a.severity === "critical" ? "critical" : a.severity === "warning" ? "warning" : "info",
      title: alertText(t, a), ...explain(c, a.key ?? "") });
  }
  return out.sort((a, b) => RANK[a.severity] - RANK[b.severity]);
}

/** Why an alert matters: what the automation does about it, or what to do by hand. */
function explain(c: Ctx, key: string): { why?: string; auto?: boolean; action?: Tpl } {
  const t = c.t;
  const u = t.ui;
  const steering = c.state("auto_irrigation")?.state === "on" && c.state("irrigation_locked")?.state !== "on";
  if (key === "vpd_high" || key === "vpd_low") {
    const st = c.state("climate_status")?.state;
    if (st && st !== "off" && !climateNeedsAttention(c)) {
      return { auto: true, why: `${u.climate_auto}: ${climateStatusText(c)}` };
    }
  }
  if (steering && (key === "dryback_high" || key === "dryback_low")) return { auto: true, why: u.why_dryback_auto };
  if (steering && key === "substrate_wet") return { auto: true };
  if (key === "root_zone_wet") return { auto: steering, why: u.why_root_zone_wet };
  const why = u.why[key];
  if (key === "bucket_high" || key === "bucket_critical" || key === "bucket_full") return { why, action: pressButton(c, "bucket_emptied", u.bucket_emptied) };
  if (key === "peak_missed" || key.startsWith("calibration_")) return { why, action: goButton(c, "settings", u.go_settings) };
  return { why };
}

export function todoList(c: Ctx): Tpl {
  const items = todos(c);
  const u = c.t.ui;
  if (!items.length) {
    return html`<section class="todo calm" aria-label=${u.todo}>
      <span class="sev ok"></span><span>${u.todo_none}</span>
    </section>`;
  }
  const mine = items.filter((i) => !i.auto);
  const auto = items.filter((i) => i.auto);
  return html`<section class="card todo" aria-label=${u.todo}>
    ${mine.length
      ? html`<h2>${u.todo} <span class="count">${mine.length}</span></h2>${rows(mine)}`
      : html`<h2><span class="sev ok"></span>${u.todo_none}</h2>`}
    ${auto.length ? html`<h3>${u.todo_auto}</h3>${rows(auto)}` : nothing}
  </section>`;
}

function rows(items: Todo[]): TemplateResult {
  return html`<ul>
    ${items.map((i) => html`<li class=${i.severity}>
      <span class="sev ${i.auto ? "info" : i.severity}" aria-hidden="true"></span>
      <div class="what">
        <div class="ttl">${i.title}</div>
        ${i.why ? html`<div class="why">${i.why}</div>` : nothing}
      </div>
      ${i.action ? html`<div class="do">${i.action}</div>` : nothing}
    </li>`)}
  </ul>`;
}
