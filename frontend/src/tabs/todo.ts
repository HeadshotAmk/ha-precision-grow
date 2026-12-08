// "To do": pending actions from binary sensors, recommendations and alerts,
// most urgent first, each with the one action that resolves it.

import { html, nothing, type TemplateResult } from "lit";
import "../confirm-button";
import { pressButton, type Ctx, type Tpl } from "../ctx";
import { alertText, fill, type Alert } from "../i18n";
import { climateNeedsAttention } from "./climate";

type Severity = "critical" | "warning" | "info";

interface Todo {
  severity: Severity;
  title: string;
  why?: string;
  action?: Tpl;
  covers?: string[];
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

export function todos(c: Ctx): Todo[] {
  const t = c.t;
  const u = t.ui;
  const out: Todo[] = [];
  const steer = c.state("steering_status")?.state;

  if (steer === "wilting") {
    out.push({ severity: "critical", title: u.todo_wilting, why: u.todo_wilting_why, covers: ["wilting"],
      action: html`<button class="action" @click=${() => c.goTab("irrigation")}>${u.details}</button>` });
  }
  if (on(c, "irrigation_locked")) {
    const reasons = (c.state("irrigation_locked")?.attributes.reasons ?? []) as string[];
    out.push({ severity: "critical", title: u.locked, covers: ["irrigation_locked"],
      why: reasons.map((r) => t.lock_reasons[r] ?? r).join(", "),
      action: html`<button class="action" @click=${() => c.moreInfo("irrigation_locked")}>${u.details}</button>` });
  }
  const res = c.status("reservoir_status");
  if (res === "critical" || res === "low" || res === "warning") {
    out.push({ severity: res === "critical" ? "critical" : "warning", title: u.todo_refill, why: refillMix(c),
      covers: ["reservoir_low", "reservoir_critical"], action: goButton(c, "nutrients", u.go_nutrients) });
  }
  if (steer === "needs_calibration") {
    out.push({ severity: "warning", title: u.todo_calibrate, why: u.todo_calibrate_why,
      covers: ["steering_needs_calibration"], action: goButton(c, "settings", u.go_settings) });
  }
  if (on(c, "flush_recommended")) {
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
  const rec = c.state("rootzone_recommendation")?.state;
  if (rec === "log_runoff" || rec === "log_fresh_runoff") {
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

  const covered = new Set(out.flatMap((o) => o.covers ?? []));
  const alerts = (c.state("alert_level")?.attributes.items ?? []) as Alert[];
  for (const a of alerts) {
    if (a.key && covered.has(a.key)) continue;
    out.push({ severity: a.severity === "critical" ? "critical" : a.severity === "warning" ? "warning" : "info",
      title: alertText(t, a) });
  }
  return out.sort((a, b) => RANK[a.severity] - RANK[b.severity]);
}

export function todoList(c: Ctx): Tpl {
  const items = todos(c);
  const u = c.t.ui;
  if (!items.length) {
    return html`<section class="todo calm" aria-label=${u.todo}>
      <span class="sev ok"></span><span>${u.todo_none}</span>
    </section>`;
  }
  return html`<section class="card todo" aria-label=${u.todo}>
    <h2>${u.todo} <span class="count">${items.length}</span></h2>
    <ul>
      ${items.map((i) => html`<li class=${i.severity}>
        <span class="sev ${i.severity}" aria-hidden="true"></span>
        <div class="what">
          <div class="ttl">${i.title}</div>
          ${i.why ? html`<div class="why">${i.why}</div>` : nothing}
        </div>
        ${i.action ? html`<div class="do">${i.action}</div>` : nothing}
      </li>`)}
    </ul>
  </section>`;
}
