// VPD map: temperature (x) against relative humidity (y). The VPD target band
// is the area between two iso-VPD curves; the current reading is a point and
// the last 24 h a faint trail. Air VPD (Tetens), like the VPD sensor.

import { LitElement, css, html, nothing, svg } from "lit";

export interface VpdMapLabels {
  zone: string;
  humid: string;
  dry: string;
  now: string;
  trail: string;
}

const M = { l: 40, r: 12, t: 10, b: 30 };

function svp(t: number): number {
  return 0.6108 * Math.exp((17.27 * t) / (t + 237.3));
}

export function vpdOf(t: number, rh: number): number {
  return svp(t) * (1 - rh / 100);
}

/** RH (%) at which air of temperature t has the given VPD. */
function rhFor(t: number, vpd: number): number {
  return 100 * (1 - vpd / svp(t));
}

export class PgVpdMap extends LitElement {
  static properties = {
    band: { attribute: false },
    tempBand: { attribute: false },
    current: { attribute: false },
    trail: { attribute: false },
    labels: { attribute: false },
    lang: { type: String },
    _w: { state: true },
  };

  band: [number, number] | null = null;
  tempBand: [number, number] | null = null;
  current: { t: number; rh: number } | null = null;
  trail: [number, number][] = [];
  labels: VpdMapLabels = { zone: "Target", humid: "too humid", dry: "too dry", now: "Now", trail: "24 h" };
  lang = "en";
  private _w = 0;
  private _ro?: ResizeObserver;

  connectedCallback(): void {
    super.connectedCallback();
    this._ro = new ResizeObserver((e) => {
      const w = Math.round(e[0].contentRect.width);
      if (w && w !== this._w) this._w = w;
    });
    this._ro.observe(this);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._ro?.disconnect();
  }

  render() {
    const W = this._w || 400;
    const H = Math.round(Math.min(320, Math.max(220, W * 0.62)));
    const pw = W - M.l - M.r;
    const ph = H - M.t - M.b;
    const temps = [...this.trail.map((p) => p[0]), ...(this.current ? [this.current.t] : []), ...(this.tempBand ?? [])];
    const t0 = Math.floor(Math.min(18, ...temps) - 1);
    const t1 = Math.ceil(Math.max(32, ...temps) + 1);
    const r0 = 30;
    const r1 = 90;
    const x = (t: number) => M.l + ((t - t0) / (t1 - t0)) * pw;
    const y = (rh: number) => M.t + ph - ((Math.min(r1, Math.max(r0, rh)) - r0) / (r1 - r0)) * ph;
    const steps = 40;
    const curve = (v: number) => Array.from({ length: steps + 1 }, (_, i) => {
      const t = t0 + ((t1 - t0) * i) / steps;
      return [x(t), y(rhFor(t, v))] as [number, number];
    });
    const path = (pts: [number, number][]) => pts.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(" ");

    let zone: unknown = nothing;
    let humid: unknown = nothing;
    let dry: unknown = nothing;
    if (this.band) {
      const lo = curve(this.band[0]);
      const hi = curve(this.band[1]);
      zone = svg`<polygon class="zone" points=${path([...lo, ...[...hi].reverse()])}></polygon>
        <polyline class="iso" points=${path(lo)}></polyline><polyline class="iso" points=${path(hi)}></polyline>`;
      humid = svg`<polygon class="humid" points=${path([...lo, [x(t1), y(r1)], [x(t0), y(r1)]])}></polygon>`;
      dry = svg`<polygon class="dry" points=${path([...hi, [x(t1), y(r0)], [x(t0), y(r0)]])}></polygon>`;
    }
    const xt: number[] = [];
    for (let t = Math.ceil(t0 / 2) * 2; t <= t1; t += W < 420 ? 4 : 2) xt.push(t);
    const yt = [30, 45, 60, 75, 90];
    const cur = this.current;
    const cv = cur ? vpdOf(cur.t, cur.rh) : null;

    return html`
      <svg width=${W} height=${H} viewBox="0 0 ${W} ${H}" role="img"
        aria-label=${cur ? `${this.labels.now}: ${cur.t} °C, ${cur.rh} %, VPD ${cv?.toFixed(2)} kPa` : this.labels.zone}>
        ${humid}${dry}${zone}
        ${this.tempBand ? svg`<rect class="tband" x=${x(this.tempBand[0])} y=${M.t}
          width=${Math.max(0, x(this.tempBand[1]) - x(this.tempBand[0]))} height=${ph}></rect>` : nothing}
        ${yt.map((r) => svg`<line class="grid" x1=${M.l} x2=${M.l + pw} y1=${y(r)} y2=${y(r)}></line>
          <text class="tick" x=${M.l - 6} y=${y(r) + 4} text-anchor="end">${r} %</text>`)}
        ${xt.map((t) => svg`<text class="tick" x=${x(t)} y=${H - 12} text-anchor="middle">${t}°</text>`)}
        ${this.band ? svg`
          <text class="region" x=${M.l + 8} y=${M.t + 16}>${this.labels.humid}</text>
          <text class="region" x=${M.l + pw - 8} y=${M.t + ph - 8} text-anchor="end">${this.labels.dry}</text>` : nothing}
        ${this.trail.length > 1 ? svg`<polyline class="trail" points=${path(this.trail.map(([t, rh]) => [x(t), y(rh)]))}></polyline>` : nothing}
        ${cur ? svg`<circle class="now-ring" cx=${x(cur.t)} cy=${y(cur.rh)} r="9"></circle>
          <circle class="now" cx=${x(cur.t)} cy=${y(cur.rh)} r="5"></circle>` : nothing}
      </svg>
      <div class="legend">
        ${this.band ? html`<span><i class="sw zone"></i>${this.labels.zone} ${this._kpa(this.band[0])}–${this._kpa(this.band[1])} kPa</span>` : nothing}
        <span><i class="sw trail"></i>${this.labels.trail}</span>
        ${cur ? html`<span><i class="sw now"></i>${this.labels.now}
          <b>${cur.t.toLocaleString(this.lang, { maximumFractionDigits: 1 })} °C · ${Math.round(cur.rh)} % ·
          ${this._kpa(cv!)} kPa</b></span>` : nothing}
      </div>`;
  }

  private _kpa(v: number): string {
    return v.toLocaleString(this.lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  static styles = css`
    :host { display: block; min-width: 0; }
    svg { display: block; font-family: inherit; }
    .zone { fill: var(--pg-good-area); }
    .iso { fill: none; stroke: var(--success-color, #43a047); stroke-width: 1; opacity: 0.6; }
    .humid { fill: var(--pg-s1); opacity: var(--pg-region-opacity, 0.08); }
    .dry { fill: var(--pg-s2); opacity: var(--pg-region-opacity, 0.08); }
    .tband { fill: none; stroke: var(--secondary-text-color); stroke-dasharray: 4 3; stroke-width: 1; opacity: 0.6; }
    .grid { stroke: var(--divider-color); stroke-width: 1; }
    .tick { font-size: 11px; fill: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
    .region { font-size: 11px; fill: var(--secondary-text-color); font-style: italic; }
    .trail { fill: none; stroke: var(--primary-text-color); stroke-width: 1.5; opacity: 0.35; stroke-linejoin: round; }
    .now { fill: var(--primary-color); stroke: var(--card-background-color, #fff); stroke-width: 2; }
    .now-ring { fill: none; stroke: var(--primary-color); stroke-width: 1.5; opacity: 0.4; }
    .legend { display: flex; flex-wrap: wrap; gap: 4px 14px; font-size: 12px; color: var(--secondary-text-color); margin-top: 4px; }
    .legend b { color: var(--primary-text-color); font-weight: 500; font-variant-numeric: tabular-nums; margin-left: 4px; }
    .sw { display: inline-block; vertical-align: middle; margin-right: 6px; }
    .sw.zone { width: 12px; height: 10px; border-radius: 2px; background: var(--pg-good-area); }
    .sw.trail { width: 16px; border-top: 1.5px solid var(--primary-text-color); opacity: 0.5; }
    .sw.now { width: 8px; height: 8px; border-radius: 50%; background: var(--primary-color); }
  `;
}

if (!customElements.get("pg-vpd-map")) customElements.define("pg-vpd-map", PgVpdMap);
