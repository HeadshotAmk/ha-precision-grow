// Shared helpers for all tabs: entity lookup, formatting, tiles, service calls.

import { html, nothing, type TemplateResult } from "lit";
import type { Strings } from "./i18n";
import type { Grow, History, HomeAssistant } from "./types";

export type Status = "optimal" | "high" | "low" | "warning" | "critical" | "ok" | undefined;
export type Tpl = TemplateResult | typeof nothing;

export interface Missing {
  title: string;
  hint?: string;
  tab?: string;
}

export interface ReadingOpts {
  key?: string;
  label: string;
  value?: number | null;
  text?: string | TemplateResult;
  unit?: string;
  /** 0-100 fill instead of a target scale (tank level). */
  meter?: number | null;
  decimals?: number;
  band?: [number, number] | null;
  status?: Status;
  sub?: string;
  missing?: Missing | null;
  tab?: string;
  /**
   * Neutral reading: the band is only shown for orientation and does not judge
   * the value (e.g. the live day dryback against the P3 night target). The
   * status word is ``word``; the colour comes only from an explicit ``status``.
   */
  neutral?: boolean;
  word?: string;
}

/** in / above / below a target band (null without value or band). */
export function bandPos(v: number | null | undefined, band: [number, number] | null | undefined): "in" | "above" | "below" | null {
  if (v == null || !band) return null;
  if (v > band[1]) return "above";
  if (v < band[0]) return "below";
  return "in";
}

export class Ctx {
  constructor(
    public hass: HomeAssistant,
    public grow: Grow,
    public t: Strings,
    public history: History,
    private host: HTMLElement,
  ) {}

  get lang(): string {
    return this.hass.locale?.language ?? this.hass.language;
  }

  state(key: string) {
    const id = this.grow.entities[key];
    return id ? this.hass.states[id] : undefined;
  }

  has(key: string): boolean {
    return !!this.state(key);
  }

  num(key: string): number | null {
    const st = this.state(key);
    if (!st) return null;
    const v = parseFloat(st.state);
    return isFinite(v) ? v : null;
  }

  number(v: number, decimals = 1): string {
    return v.toLocaleString(this.lang, { maximumFractionDigits: decimals });
  }

  fmt(key: string, decimals = 1): string {
    const st = this.state(key);
    if (!st || st.state === "unknown" || st.state === "unavailable") return "–";
    const v = parseFloat(st.state);
    const unit = st.attributes.unit_of_measurement ?? "";
    if (!isFinite(v)) return st.state;
    const n = this.number(v, decimals);
    return unit ? `${n} ${unit}` : n;
  }

  status(key: string): Status {
    return this.state(key)?.state as Status;
  }

  range(r: unknown, unit: string): string {
    if (!Array.isArray(r) || r[0] == null || r[1] == null) return "";
    return `${this.t.target} ${r[0]}–${r[1]} ${unit}`;
  }

  band(key: string): [number, number] | null {
    const r = this.grow.targets[key];
    return Array.isArray(r) ? [r[0], r[1]] : null;
  }

  date(iso: string | undefined | null): string {
    if (!iso) return "–";
    const d = new Date(iso.length === 10 ? `${iso}T00:00:00` : iso);
    if (isNaN(d.getTime())) return iso;
    return d.toLocaleDateString(this.lang, { day: "2-digit", month: "2-digit", year: "numeric" });
  }

  moreInfo(key: string): void {
    const entityId = this.grow.entities[key] ?? key;
    this.host.dispatchEvent(
      new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }),
    );
  }

  toast(message: string): void {
    this.host.dispatchEvent(
      new CustomEvent("hass-notification", { detail: { message }, bubbles: true, composed: true }),
    );
  }

  /** Call a precision_grow service for this grow; toast on success or error. */
  async service(service: string, data: Record<string, unknown>): Promise<boolean> {
    try {
      await this.hass.callService("precision_grow", service, { entry_id: this.grow.entry_id, ...data });
      this.toast(this.t.saved);
      return true;
    } catch (err: any) {
      this.toast(`${this.t.save_failed}: ${err?.message ?? err}`);
      return false;
    }
  }

  points(key: string, live = true): [number, number][] {
    const id = this.grow.entities[key];
    const raw = id ? this.history[id] : undefined;
    if (!raw) return [];
    const out: [number, number][] = [];
    for (const p of raw) {
      const v = parseFloat(p.s);
      if (isFinite(v)) out.push([p.lu * 1000, v]);
    }
    const cur = this.num(key);
    if (live && out.length && cur !== null) out.push([Date.now(), cur]);
    return out;
  }

  /** Re-render the panel (local view state such as the selected pot changed). */
  refresh(): void {
    (this.host as any).requestUpdate?.();
  }

  /** Open another panel tab (handled by the panel shell). */
  goTab(tab: string): void {
    this.host.dispatchEvent(new CustomEvent("pg-tab", { detail: { tab } }));
  }

  /** Raw numeric value of an entity, or null when unknown. */
  val(key: string): number | null {
    return this.num(key);
  }

  unitOf(key: string): string {
    return this.state(key)?.attributes.unit_of_measurement ?? "";
  }

  /**
   * Reading tile: label, value, a care scale with the target zone and a marker,
   * the target band as text. Out-of-band readings name the direction; missing
   * readings say what is missing and where to fix it.
   */
  reading(o: ReadingOpts): Tpl {
    const t = this.t;
    const dec = o.decimals ?? 1;
    const click = () => {
      if (o.missing?.tab) this.goTab(o.missing.tab);
      else if (o.tab) this.goTab(o.tab);
      else if (o.key) this.moreInfo(o.key);
    };
    if (o.missing || (o.value == null && o.text == null)) {
      const m = o.missing ?? { title: t.ui.missing_sensor };
      return html`<button class="reading missing" @click=${click}>
        <span class="rhead"><span class="rlabel">${o.label}</span></span>
        <span class="rmiss">${m.title}</span>
        ${m.hint ? html`<span class="rsub">${m.hint}</span>` : nothing}
      </button>`;
    }
    const judged = bandPos(o.value, o.band);
    const pos = o.neutral ? null : judged;
    const status = o.neutral ? o.status : o.status ?? (pos === "in" ? "ok" : pos ? "warning" : undefined);
    const word = o.word ?? (status === "critical"
      ? (pos === "below" ? t.ui.below : pos === "above" ? t.ui.above : "")
      : pos === "in" ? t.ui.in_band : pos === "above" ? t.ui.above : pos === "below" ? t.ui.below : "");
    const unit = o.unit ?? (o.key ? this.unitOf(o.key) : "");
    const valueText = o.text ?? this.number(o.value as number, dec);
    let scale: Tpl = nothing;
    if (o.meter != null) {
      scale = html`<span class="scale meter" aria-hidden="true"><span class="fillbar" style="width:${Math.min(100, Math.max(0, o.meter))}%"></span></span>`;
    } else if (o.band && o.value != null) {
      const [b0, b1] = o.band;
      const w = Math.max(b1 - b0, Math.abs(b1) * 0.1, 0.1);
      const lo = Math.min(b0 - w * 0.75, o.value - w * 0.1);
      const hi = Math.max(b1 + w * 0.75, o.value + w * 0.1);
      const pct = (v: number) => ((v - lo) / (hi - lo)) * 100;
      scale = html`<span class="scale" aria-hidden="true">
        <span class="zone" style="left:${pct(b0)}%;width:${pct(b1) - pct(b0)}%"></span>
        <span class="mark" style="left:${pct(o.value)}%"></span>
      </span>`;
    }
    const sub = o.sub ?? (o.band ? fillBand(t.ui.target_band, o.band, unit, this) : "");
    return html`<button class="reading ${status ?? ""} ${pos && pos !== "in" ? "off" : ""}" @click=${click}>
      <span class="rhead"><span class="rlabel">${o.label}</span>
        ${word ? html`<span class="rstate">${word}</span>` : nothing}</span>
      <span class="rval ${typeof valueText === "string" && valueText.length > 12 ? "txt" : ""}">${valueText}${unit && !o.text ? html`<small>${unit}</small>` : nothing}</span>
      ${scale}
      ${sub ? html`<span class="rsub">${sub}</span>` : nothing}
    </button>`;
  }

  tile(key: string, label: string, opts: { decimals?: number; sub?: string; status?: Status; value?: string } = {}): Tpl {
    if (!this.grow.entities[key]) return nothing;
    return this.reading({
      key, label, text: opts.value ?? this.fmt(key, opts.decimals), sub: opts.sub,
      status: opts.status === "optimal" ? "ok" : opts.status === "high" || opts.status === "low" ? "warning" : opts.status,
    });
  }
}

function fillBand(tpl: string, band: [number, number], unit: string, c: Ctx): string {
  return tpl.replace("{lo}", c.number(band[0], 2)).replace("{hi}", c.number(band[1], 2)).replace("{unit}", unit).trim();
}

// --- entity-bound controls (settings tab) ----------------------------------

export interface FieldOpts {
  hint?: string;
}

/** Call an entity service and toast the result. */
async function entityCall(c: Ctx, domain: string, service: string, entityId: string, data: Record<string, unknown> = {}): Promise<boolean> {
  try {
    await c.hass.callService(domain, service, { entity_id: entityId, ...data });
    c.toast(c.t.saved);
    return true;
  } catch (err: any) {
    c.toast(`${c.t.save_failed}: ${err?.message ?? err}`);
    return false;
  }
}

function fieldWrap(label: string, control: TemplateResult, hint?: string): TemplateResult {
  return html`<div class="field">
    <label>${label}${control}</label>
    ${hint ? html`<div class="hint">${hint}</div>` : nothing}
  </div>`;
}

/** Number entity as an input; saved on change (blur / enter). */
export function numberField(c: Ctx, key: string, label: string, opts: FieldOpts = {}): Tpl {
  const id = c.grow.entities[key];
  const st = id ? c.hass.states[id] : undefined;
  if (!id || !st) return nothing;
  const a = st.attributes;
  const unit = a.unit_of_measurement ? ` (${a.unit_of_measurement})` : "";
  const onChange = (ev: Event) => {
    const input = ev.target as HTMLInputElement;
    const v = toNumber(input.value);
    if (v === undefined || !input.checkValidity()) {
      input.value = st.state;
      return;
    }
    entityCall(c, "number", "set_value", id, { value: v });
  };
  return fieldWrap(`${label}${unit}`, html`<input type="number" inputmode="decimal"
    min=${a.min ?? ""} max=${a.max ?? ""} step=${a.step ?? "any"}
    .value=${st.state === "unknown" || st.state === "unavailable" ? "" : st.state}
    @change=${onChange}>`, opts.hint);
}

/** Time entity (HH:MM) as an input. */
export function timeField(c: Ctx, key: string, label: string, opts: FieldOpts = {}): Tpl {
  const id = c.grow.entities[key];
  const st = id ? c.hass.states[id] : undefined;
  if (!id || !st) return nothing;
  const onChange = (ev: Event) => {
    const v = (ev.target as HTMLInputElement).value;
    if (/^\d{2}:\d{2}$/.test(v)) entityCall(c, "time", "set_value", id, { time: `${v}:00` });
  };
  return fieldWrap(label, html`<input type="time" .value=${st.state.slice(0, 5)} @change=${onChange}>`, opts.hint);
}

/** Press a button entity, optionally behind a two-step confirmation. */
export function pressButton(c: Ctx, key: string, label: string, confirm?: string, disabled = false): Tpl {
  const id = c.grow.entities[key];
  if (!id) return nothing;
  const press = () => entityCall(c, "button", "press", id);
  if (confirm) {
    return html`<pg-confirm-button label=${label} confirm-label=${confirm} ?disabled=${disabled}
      @confirmed=${press}></pg-confirm-button>`;
  }
  return html`<button class="action" ?disabled=${disabled} @click=${press}>${label}</button>`;
}

/** Select entity: choose an option, apply it behind a confirmation. */
export function selectApply(c: Ctx, key: string, label: string, names: Record<string, string>, confirm: string): Tpl {
  const id = c.grow.entities[key];
  const st = id ? c.hass.states[id] : undefined;
  if (!id || !st) return nothing;
  let chosen = st.state;
  const options = (st.attributes.options ?? []) as string[];
  return html`<div class="field">
    <label>${label}
      <select class="input" @change=${(ev: Event) => (chosen = (ev.target as HTMLSelectElement).value)}>
        ${options.map((o) => html`<option value=${o} ?selected=${o === st.state}>${names[o] ?? o}</option>`)}
      </select>
    </label>
    <pg-confirm-button label=${c.t.apply} confirm-label=${confirm}
      @confirmed=${() => chosen !== st.state && entityCall(c, "select", "select_option", id, { option: chosen })}></pg-confirm-button>
  </div>`;
}

/** Read named numeric/text fields from a form; empty numbers are omitted. */
export function formValues(form: HTMLFormElement): Record<string, string> {
  const out: Record<string, string> = {};
  new FormData(form).forEach((v, k) => {
    const s = String(v).trim();
    if (s !== "") out[k] = s;
  });
  return out;
}

export function toNumber(v: string | undefined): number | undefined {
  if (v === undefined) return undefined;
  const n = parseFloat(v.replace(",", "."));
  return isFinite(n) ? n : undefined;
}
