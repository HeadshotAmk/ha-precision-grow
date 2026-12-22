// Nutrient calculator card: litres in, Micro/Bloom/CalMag doses out (service
// precision_grow.calculate_mix with a response). Light DOM so the panel styles apply.

import { LitElement, html, nothing } from "lit";
import { fill, type Strings } from "../i18n";
import type { HomeAssistant } from "../types";
import { fillTankForm } from "./tank-form";

export interface MixItem { key: string; text: string; params?: Record<string, any> }

export interface MixResult {
  stage: string;
  volume_l: number;
  volume_source?: string;
  target_ec: number;
  target_reason?: string;
  target_band?: [number, number] | null;
  expected_ec: number;
  dose_pct: number;
  micro_ml: number;
  bloom_ml: number;
  calmag_ml: number;
  ec_per_mlpl?: number;
  order: MixItem[];
  warnings: MixItem[];
  notes: MixItem[];
}

export function itemText(t: Strings, it: MixItem, lang: string): string {
  const tpl = t.mix_items[it.key];
  if (!tpl) return it.text;
  const params = Object.fromEntries(Object.entries(it.params ?? {}).map(([k, v]) =>
    [k, typeof v === "number" ? v.toLocaleString(lang, { maximumFractionDigits: 2 }) : v]));
  return fill(tpl, params);
}

export class PgMixCalculator extends LitElement {
  static properties = {
    hass: { attribute: false },
    t: { attribute: false },
    entryId: { type: String, attribute: "entry-id" },
    initial: { attribute: false },
    lang: { type: String },
    _result: { state: true },
    _busy: { state: true },
    _error: { state: true },
  };

  hass!: HomeAssistant;
  t!: Strings;
  entryId = "";
  lang = "en";
  initial: MixResult | null = null;
  private _result: MixResult | null = null;
  private _busy = false;
  private _error = "";

  createRenderRoot() {
    return this;
  }

  private _n(v: number | null | undefined, d = 1): string {
    return v == null ? "–"
      : v.toLocaleString(this.lang, { maximumFractionDigits: d, minimumFractionDigits: d > 1 ? d : 0 });
  }

  private async _calc(ev: Event): Promise<void> {
    ev.preventDefault();
    const form = ev.target as HTMLFormElement;
    const raw = (new FormData(form).get("volume_l") ?? "").toString().replace(",", ".");
    const vol = parseFloat(raw);
    if (!isFinite(vol) || vol <= 0) return;
    this._busy = true;
    this._error = "";
    try {
      const res = await this.hass.callWS<{ response: MixResult }>({
        type: "call_service",
        domain: "precision_grow",
        service: "calculate_mix",
        service_data: { entry_id: this.entryId, volume_l: vol },
        return_response: true,
      });
      this._result = res.response;
    } catch (err: any) {
      this._error = err?.message ?? String(err);
    } finally {
      this._busy = false;
    }
  }

  private _use(r: MixResult): void {
    fillTankForm(this.getRootNode() as ParentNode, {
      added_l: r.volume_l, micro_ml: r.micro_ml, bloom_ml: r.bloom_ml, calmag_ml: r.calmag_ml,
    }, this.lang);
  }

  render() {
    const t = this.t;
    const r = this._result ?? this.initial;
    if (!r) return html`<p class="muted">${t.no_data}</p>`;
    const reason = r.target_reason ? t.mix_reasons[r.target_reason] ?? r.target_reason : "";
    return html`
      <form @submit=${this._calc}>
        <label>${t.mix_volume}<input name="volume_l" inputmode="decimal" required
          pattern="[0-9]+([.,][0-9]+)?" .value=${this.initial?.volume_l == null ? "" : this._n(this.initial.volume_l)}></label>
        <button type="submit" ?disabled=${this._busy}>${t.mix_calculate}</button>
      </form>
      ${this._error ? html`<div class="alert critical">${this._error}</div>` : nothing}
      <div class="kv">
        <span>${t.mix_stage}</span><b>${t.mix_stages[r.stage] ?? r.stage}, ${r.dose_pct} % ${t.mix_dose}</b>
        <span>${t.target_ec}</span><b>${this._n(r.target_ec, 2)} mS/cm${reason ? ` (${reason})` : ""}</b>
        <span>${t.mix_amount}</span><b>${this._n(r.volume_l)} L</b>
      </div>
      <div class="tiles">
        <div class="tile static"><span class="tlabel">CalMag</span><span class="tval">${this._n(r.calmag_ml)}<small>mL</small></span></div>
        <div class="tile static"><span class="tlabel">Micro</span><span class="tval">${this._n(r.micro_ml)}<small>mL</small></span></div>
        <div class="tile static"><span class="tlabel">Bloom</span><span class="tval">${this._n(r.bloom_ml)}<small>mL</small></span></div>
        <div class="tile static"><span class="tlabel">${t.mix_expected_ec}</span>
          <span class="tval">${this._n(r.expected_ec, 2)}<small>mS/cm</small></span>
          <span class="tsub">${fill(t.mix_estimate, { v: this._n(r.ec_per_mlpl, 2) })}</span></div>
      </div>
      ${r.warnings.map((w) => html`<div class="alert warning">${itemText(t, w, this.lang)}</div>`)}
      <div class="actions"><button type="button" class="action" @click=${() => this._use(r)}>${t.tank.use}</button></div>
      <h3>${t.mix_order}</h3>
      <ol>${r.order.map((o) => html`<li>${itemText(t, o, this.lang)}</li>`)}</ol>
      ${r.notes.map((n) => html`<p class="muted">${itemText(t, n, this.lang)}</p>`)}`;
  }
}

if (!customElements.get("pg-mix-calculator")) {
  customElements.define("pg-mix-calculator", PgMixCalculator);
}
