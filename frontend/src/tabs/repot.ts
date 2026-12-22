// Guided repotting: the red banner on every tab and the card in the settings.
// Order per pot: weigh the empty pot, enter the new substrate, plant and water, "pot is full".

import { html, nothing } from "lit";
import { keyed } from "lit/directives/keyed.js";
import "../confirm-button";
import { formValues, toNumber, type Ctx, type Tpl } from "../ctx";
import { fill } from "../i18n";
import type { RepotPot } from "../types";
import { flushWaiting, workActive } from "./todo";

/** Pot picked by hand; null = the first one that is still open. */
let chosen: number | null = null;
let sizeError = false;

function grams(c: Ctx, v: number | null | undefined): string {
  return v == null ? "–" : `${c.number(v, 0)} g`;
}

function potName(c: Ctx, i: number): string {
  return c.grow.pots?.[i]?.name ?? String(i + 1);
}

/** What to do next, in the order of the card. Pots without a value are skipped, like in the backend. */
function nextStep(c: Ctx): string {
  const u = c.t.ui;
  const r = c.grow.repot!;
  if (!r.size) return u.repot_next_size;
  const i = r.pots.findIndex((p, n) => !p.full && r.missing.includes(potName(c, n)));
  if (i < 0) return u.repot_next_finish;
  const p = r.pots[i];
  const text = !p.empty ? u.repot_next_empty : !p.substrate ? u.repot_next_substrate : u.repot_next_full;
  return fill(text, { pot: potName(c, i) });
}

/** Replaces the header on every tab until the repotting is finished or cancelled. */
export function repotBanner(c: Ctx): Tpl {
  const u = c.t.ui;
  const r = c.grow.repot;
  if (!r) return nothing;
  const weighed = r.pots.some((p) => p.empty || p.substrate);
  return html`<section class="status work wide" role="status">
    <div class="srow">
      <div class="wtext">
        <span class="pname">${u.repot_running}</span>
        <span>${fill(u.repot_next, { step: nextStep(c) })}</span>
        <span>${u.repot_paused}</span>
      </div>
      <div class="wbtns">
        <button class="action primary" ?disabled=${!r.size || r.missing.length > 0}
          @click=${() => c.service("repot", { action: "finish" })}>${u.repot_finish}</button>
        <button class="action" @click=${() => c.goTab("settings")}>${u.repot_go}</button>
        ${weighed ? nothing : html`<button class="action"
          @click=${() => c.service("repot", { action: "cancel" })}>${u.repot_cancel}</button>`}
      </div>
    </div>
  </section>`;
}

/** Start button above the pot calibration. */
export function repotStart(c: Ctx): Tpl {
  const u = c.t.ui;
  if (c.grow.repot) return nothing;
  const flush = !!flushWaiting(c) || c.state("flush_status")?.state === "running";
  const blocked = workActive(c) || flush;
  return html`<h3>${u.repot_title}</h3>
    <p class="muted">${blocked ? u.repot_blocked : u.repot_start_hint}</p>
    <div class="actions"><pg-confirm-button label=${u.repot_title} confirm-label=${u.repot_start_q} ?disabled=${blocked}
      @confirmed=${() => { chosen = null; sizeError = false; c.service("repot", { action: "start" }); }}></pg-confirm-button></div>`;
}

function sizeStep(c: Ctx): Tpl {
  const u = c.t.ui;
  const r = c.grow.repot!;
  const stored = c.num("container_size_ml");
  const submit = async (ev: Event) => {
    ev.preventDefault();
    const form = ev.target as HTMLFormElement;
    const text = (formValues(form).litres ?? "").trim();
    // the service takes 100 to 50000 mL
    const ml = /^\d+([.,]\d+)?$/.test(text) ? Math.round(Number(text.replace(",", ".")) * 1000) : 0;
    sizeError = !(ml >= 100 && ml <= 50000);
    c.refresh();
    if (!sizeError && (await c.service("repot", { action: "size", container_size_ml: ml }))) form.reset();
  };
  return html`<h3>${u.repot_size_title}</h3>
    ${r.size && stored !== null ? html`<p class="muted">${fill(u.repot_size_saved, { v: c.number(stored / 1000, 2) })}</p>` : nothing}
    ${keyed(`${c.grow.entry_id} ${r.since}`, html`<form novalidate @submit=${submit}>
      <label>${u.repot_size}<input name="litres" inputmode="decimal" autocomplete="off"></label>
      <button type="submit">${c.t.save}</button>
      ${sizeError ? html`<div class="alert critical" role="alert" style="grid-column:1/-1">${u.repot_size_invalid}</div>` : nothing}
    </form>`)}`;
}

function potSteps(c: Ctx, i: number, step: RepotPot): Tpl {
  const t = c.t;
  const u = t.ui;
  const p = c.grow.pots![i];
  const silent = p.raw_weight === null;
  const now = grams(c, p.raw_weight);
  const old = step.coco + step.perlite;
  const calibrate = (name: "empty" | "full") => () => {
    chosen = name === "full" ? null : i;
    c.service("calibrate_pot", { pot: p.index, step: name });
  };
  const submit = async (ev: Event) => {
    ev.preventDefault();
    const form = ev.target as HTMLFormElement;
    const v = formValues(form);
    const coco = toNumber(v.coco_g);
    if (coco === undefined) return;
    chosen = i;
    if (await c.service("set_substrate", { pot: p.index, coco_g: coco, perlite_g: toNumber(v.perlite_g) ?? 0 })) form.reset();
  };
  const num = "[0-9]+([.,][0-9]+)?";
  const ready = step.empty && step.substrate;
  return html`
    ${silent ? html`<div class="alert warning">${fill(u.repot_no_value, { pot: p.name })}</div>` : nothing}
    <p class="muted">${fill(u.cal_now, { w: now })}</p>
    ${keyed(`${c.grow.entry_id} ${c.grow.repot!.since} ${i}`, html`<ol class="steps">
      <li class=${step.empty ? "done" : ""}>
        <span class="stitle">${u.cal_empty_title}</span>
        <p class="muted">${u.repot_empty_hint}</p>
        <span class="state">${step.empty ? u.repot_saved : u.cal_open}</span>
        <div class="actions"><pg-confirm-button label=${u.empty_pot} confirm-label=${fill(u.cal_empty_q, { pot: p.name, w: now })}
          ?disabled=${silent} @confirmed=${calibrate("empty")}></pg-confirm-button></div>
      </li>
      <li class=${step.substrate ? "done" : ""}>
        <span class="stitle">${u.repot_substrate_title}</span>
        <p class="muted">${u.repot_substrate_hint}</p>
        <p class="muted">${old > 0 ? fill(u.repot_old, { v: c.number(old, 0) }) : u.repot_old_none}</p>
        <span class="state">${step.substrate ? u.repot_saved : u.cal_open}</span>
        <form @submit=${submit}>
          <label>${u.coco}<input name="coco_g" inputmode="decimal" autocomplete="off" required pattern=${num}></label>
          <label>${u.perlite}<input name="perlite_g" inputmode="decimal" autocomplete="off" pattern=${num}></label>
          <button type="submit">${t.save}</button>
        </form>
      </li>
      <li class=${step.full ? "done" : ""}>
        <span class="stitle">${u.repot_full_title}</span>
        <p class="muted">${u.repot_full_hint}</p>
        <span class="state">${step.full ? u.repot_saved : ready ? u.cal_open : u.repot_full_wait}</span>
        <div class="actions"><pg-confirm-button label=${t.save_fc} confirm-label=${fill(u.cal_full_q, { pot: p.name, w: now })}
          ?disabled=${silent || !ready} @confirmed=${calibrate("full")}></pg-confirm-button></div>
      </li>
    </ol>`)}`;
}

/** Top of the settings while repotting. */
export function repotCard(c: Ctx): Tpl {
  const u = c.t.ui;
  const r = c.grow.repot;
  if (!r) return nothing;
  const pots = c.grow.pots ?? [];
  const open = r.pots.findIndex((p) => !p.full);
  const i = Math.max(0, Math.min(chosen ?? open, pots.length - 1));
  const unweighed = (c.grow.runoff_slots?.length ?? 0) > pots.length;
  return html`<div class="card wide">
    <h2>${u.repot_title}</h2>
    ${sizeStep(c)}
    ${pots.length > 1 ? html`<div class="potsel cal" role="tablist" aria-label=${c.t.cal_pot} style="margin-top:12px">
      ${pots.map((q, n) => html`<button role="tab" aria-selected=${n === i} class=${n === i ? "on" : ""}
        @click=${() => { chosen = n; c.refresh(); }}>${q.name}
        <small>${r.pots[n]?.full ? u.repot_pot_done : u.repot_pot_open}</small></button>`)}
    </div>` : nothing}
    ${pots.length && r.pots[i] ? potSteps(c, i, r.pots[i]) : nothing}
    ${unweighed || !pots.length ? html`<p class="muted" style="margin-top:12px">${u.repot_no_scale}</p>` : nothing}
  </div>`;
}
