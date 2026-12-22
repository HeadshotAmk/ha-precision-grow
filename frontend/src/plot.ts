// Time plot on one y axis: lines, steps, dots or day bars, target areas,
// labelled reference rules, shaded time spans (day phases) and event markers.
// Plain SVG sized to the real pixel width so text never stretches.

import { LitElement, css, html, nothing, svg, type TemplateResult } from "lit";

export interface PlotSeries {
  label: string;
  color: string;
  points: [number, number][]; // [epoch ms, value]
  kind?: "line" | "step" | "dots" | "bars";
  dashed?: boolean;
  /** Bars: true = value inside its target band (full colour), false = outside (status colour). */
  inBand?: (v: number) => boolean;
  legend?: boolean;
}

export interface PlotArea {
  label?: string;
  points: [number, number, number][]; // [epoch ms, low, high]
}

export interface PlotRule {
  y: number;
  label: string;
  tone?: "neutral" | "critical";
}

export interface PlotSpan {
  start: number;
  end: number;
  label: string;
  title?: string;
  shade: number; // 0..3
  estimated?: boolean;
}

export interface PlotMarker {
  t: number;
  label: string;
}

const M = { l: 44, r: 10, t: 20, b: 22 };
const HOUR = 3600 * 1000;
const DAY = 24 * HOUR;

/** Decimals a tick step needs: 2.5 -> 1, 0.25 -> 2, 5 -> 0. */
export function stepDecimals(step: number): number {
  for (let d = 0; d < 3; d++) if (Math.abs(step * 10 ** d - Math.round(step * 10 ** d)) < 1e-6) return d;
  return 3;
}

function niceStep(raw: number): number {
  const p = Math.pow(10, Math.floor(Math.log10(raw)));
  const f = raw / p;
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p;
}

export class PgPlot extends LitElement {
  static properties = {
    series: { attribute: false },
    areas: { attribute: false },
    rules: { attribute: false },
    spans: { attribute: false },
    markers: { attribute: false },
    start: { type: Number },
    end: { type: Number },
    height: { type: Number },
    unit: { type: String },
    decimals: { type: Number },
    lang: { type: String },
    noData: { type: String, attribute: "no-data" },
    zero: { type: Boolean },
    days: { type: Boolean },
    _w: { state: true },
    _hover: { state: true },
  };

  series: PlotSeries[] = [];
  areas: PlotArea[] = [];
  rules: PlotRule[] = [];
  spans: PlotSpan[] = [];
  markers: PlotMarker[] = [];
  start = 0;
  end = 0;
  height = 200;
  unit = "";
  decimals = 1;
  lang = "en";
  noData = "No data";
  zero = false;
  days = false;
  private _w = 0;
  private _hover: number | null = null;
  private _ro?: ResizeObserver;

  connectedCallback(): void {
    super.connectedCallback();
    this._ro = new ResizeObserver((entries) => {
      const w = Math.round(entries[0].contentRect.width);
      if (w && w !== this._w) this._w = w;
    });
    this._ro.observe(this);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._ro?.disconnect();
  }

  private get _hasData(): boolean {
    return this.series.some((s) => s.points.length);
  }

  private _yRange(): [number, number, number] {
    let lo = Infinity;
    let hi = -Infinity;
    const take = (v: number) => {
      if (!isFinite(v)) return;
      if (v < lo) lo = v;
      if (v > hi) hi = v;
    };
    for (const s of this.series) for (const [t, v] of s.points) if (t >= this.start - DAY && t <= this.end + DAY) take(v);
    for (const a of this.areas) for (const [, l, h] of a.points) { take(l); take(h); }
    for (const r of this.rules) take(r.y);
    if (this.zero) take(0);
    if (!isFinite(lo)) return [0, 1, 0.5];
    if (hi - lo < 1e-6) { lo -= 1; hi += 1; }
    const pad = (hi - lo) * 0.08;
    // quantities that are never negative keep an axis that starts at 0
    lo = lo >= 0 ? Math.max(0, this.zero ? lo : lo - pad) : lo - pad;
    hi += pad;
    const step = niceStep((hi - lo) / 4);
    return [Math.floor(lo / step) * step, Math.ceil(hi / step) * step, step];
  }

  private _fmt(v: number, d = this.decimals): string {
    return v.toLocaleString(this.lang, { minimumFractionDigits: d, maximumFractionDigits: d });
  }

  private _time(t: number, withDate = false): string {
    const d = new Date(t);
    if (this.days || withDate) return d.toLocaleDateString(this.lang, { day: "2-digit", month: "2-digit" });
    return d.toLocaleTimeString(this.lang, { hour: "2-digit", minute: "2-digit" });
  }

  private _valueAt(s: PlotSeries, t: number): number | null {
    if (!s.points.length) return null;
    if (s.kind === "bars" || s.kind === "dots") {
      const tol = s.kind === "bars" ? DAY / 2 : (this.end - this.start) / 40;
      let best: [number, number] | null = null;
      for (const p of s.points) {
        if (!isFinite(p[1])) continue;
        const c = s.kind === "bars" ? p[0] + DAY / 2 : p[0];
        if (Math.abs(c - t) <= tol && (!best || Math.abs(c - t) < Math.abs(best[0] - t))) best = [c, p[1]];
      }
      return best ? best[1] : null;
    }
    let val: number | null = null;
    for (const [pt, v] of s.points) {
      if (pt > t) break;
      val = isFinite(v) ? v : null;
    }
    return val;
  }

  private _onMove(ev: PointerEvent) {
    const rect = (ev.currentTarget as SVGElement).getBoundingClientRect();
    const x = ev.clientX - rect.left - M.l;
    const pw = rect.width - M.l - M.r;
    const frac = Math.min(1, Math.max(0, x / pw));
    this._hover = this.start + frac * (this.end - this.start);
  }

  private _xTicks(pw: number): number[] {
    const span = this.end - this.start;
    const out: number[] = [];
    if (!this.days && span <= 50 * HOUR) {
      const every = (pw < 420 ? 6 : 3) * HOUR;
      const d = new Date(this.start);
      d.setMinutes(0, 0, 0);
      let t = d.getTime();
      while (t < this.start || new Date(t).getHours() % (every / HOUR) !== 0) t += HOUR;
      for (; t <= this.end; t += every) out.push(t);
      return out;
    }
    const days = Math.max(1, Math.round(span / DAY));
    const step = Math.max(1, Math.ceil(days / Math.max(2, Math.floor(pw / 64))));
    const d = new Date(this.start);
    d.setHours(0, 0, 0, 0);
    for (let t = d.getTime() + (this.days ? DAY / 2 : DAY), i = 0; t <= this.end; t += DAY, i++) {
      if (i % step === 0 && t >= this.start) out.push(t);
    }
    return out;
  }

  render() {
    if (!this._hasData) return html`<div class="empty">${this.noData}</div>`;
    const W = this._w || 600;
    const H = this.height;
    const pw = Math.max(10, W - M.l - M.r);
    const ph = H - M.t - M.b;
    const [ylo, yhi, ystep] = this._yRange();
    const span = Math.max(1, this.end - this.start);
    const x = (t: number) => M.l + ((t - this.start) / span) * pw;
    const y = (v: number) => M.t + ph - ((v - ylo) / (yhi - ylo)) * ph;
    const clipId = `c${Math.random().toString(36).slice(2, 8)}`;

    const yTicks: number[] = [];
    for (let v = ylo; v <= yhi + ystep / 2; v += ystep) yTicks.push(v);
    const yDec = stepDecimals(ystep);

    const spans = this.spans.map((s) => {
      const x0 = Math.max(M.l, x(s.start));
      const x1 = Math.min(M.l + pw, x(s.end));
      if (x1 - x0 < 1) return nothing;
      const wide = x1 - x0 > 22;
      return svg`<g class="span s${s.shade} ${s.estimated ? "est" : ""}">
        <rect x=${x0} y=${M.t} width=${x1 - x0} height=${ph}><title>${s.title ?? s.label}</title></rect>
        <line x1=${x0} x2=${x0} y1=${M.t} y2=${M.t + ph}></line>
        ${wide ? svg`<text x=${(x0 + x1) / 2} y=${M.t - 6} text-anchor="middle">${s.label}</text>` : nothing}
      </g>`;
    });

    const areas = this.areas.map((a) => {
      if (!a.points.length) return nothing;
      const top = a.points.map(([t, , h]) => `${x(t).toFixed(1)},${y(h).toFixed(1)}`);
      const bot = [...a.points].reverse().map(([t, l]) => `${x(t).toFixed(1)},${y(l).toFixed(1)}`);
      return svg`<polygon class="area" points=${[...top, ...bot].join(" ")}></polygon>`;
    });

    // rule labels: right-aligned above the line, pushed below when they collide
    const placed: number[] = [];
    const rules = [...this.rules].sort((a, b) => b.y - a.y).map((r) => {
      const ry = y(r.y);
      let ly = ry - 4;
      if (placed.some((p) => Math.abs(p - ly) < 11)) ly = ry + 11;
      if (placed.some((p) => Math.abs(p - ly) < 11)) ly = NaN;
      if (!isNaN(ly)) placed.push(ly);
      return svg`<g class="rule ${r.tone ?? "neutral"}">
        <line x1=${M.l} x2=${M.l + pw} y1=${ry} y2=${ry}></line>
        ${isNaN(ly) ? nothing : svg`<text x=${M.l + pw - 2} y=${ly} text-anchor="end">${r.label}</text>`}
      </g>`;
    });

    const marks = this.series.map((s) => {
      const pts = s.points.filter(([t]) => t >= this.start - DAY && t <= this.end + DAY);
      if (!pts.length) return nothing;
      if (s.kind === "bars") {
        const bw = Math.max(2, (DAY / span) * pw - 2);
        return pts.map(([t, v]) => {
          const ok = s.inBand ? s.inBand(v) : true;
          const x0 = x(t) + 1;
          const y0 = y(Math.max(v, ylo));
          const yb = y(Math.max(0, ylo));
          return svg`<rect class="bar ${ok ? "" : "off"}" x=${x0} y=${Math.min(y0, yb)} width=${bw}
            height=${Math.max(1, Math.abs(yb - y0))} rx=${Math.min(3, bw / 3)}
            style=${ok ? `fill:${s.color}` : ""}></rect>`;
        });
      }
      if (s.kind === "dots") {
        return pts.filter(([, v]) => isFinite(v)).map(([t, v]) => svg`<circle class="dot" cx=${x(t)} cy=${y(v)} r="4" style="fill:${s.color}"></circle>`);
      }
      // NaN = sensor away: the line stops there and starts again with the next value
      let d = "";
      let pen = false;
      pts.forEach(([t, v], i) => {
        const px = x(t).toFixed(1);
        if (!isFinite(v)) {
          if (pen && s.kind === "step") d += `L${px},${y(pts[i - 1][1]).toFixed(1)}`;
          pen = false;
          return;
        }
        const py = y(v).toFixed(1);
        if (!pen) d += `M${px},${py}`;
        else if (s.kind === "step") d += `L${px},${y(pts[i - 1][1]).toFixed(1)}L${px},${py}`;
        else d += `L${px},${py}`;
        pen = true;
      });
      return svg`<path class="line ${s.dashed ? "dashed" : ""}" d=${d} style="stroke:${s.color}"></path>`;
    });

    const markers = this.markers.filter((m) => m.t >= this.start && m.t <= this.end).map((m) => {
      const mx = x(m.t);
      const by = M.t + ph;
      return svg`<g class="marker"><line x1=${mx} x2=${mx} y1=${by - 7} y2=${by}></line>
        <path d="M${mx - 4},${by - 7} L${mx + 4},${by - 7} L${mx},${by - 12} Z"></path></g>`;
    });

    const hx = this._hover !== null ? x(this._hover) : null;
    const xt = this._xTicks(pw);

    return html`
      ${this._readout()}
      <svg width=${W} height=${H} viewBox="0 0 ${W} ${H}" role="img"
        @pointermove=${this._onMove} @pointerleave=${() => (this._hover = null)}>
        <defs><clipPath id=${clipId}><rect x=${M.l} y=${M.t - 1} width=${pw} height=${ph + 2}></rect></clipPath></defs>
        ${spans}
        ${yTicks.map((v) => svg`<line class="grid" x1=${M.l} x2=${M.l + pw} y1=${y(v)} y2=${y(v)}></line>
          <text class="tick" x=${M.l - 6} y=${y(v) + 4} text-anchor="end">${v.toLocaleString(this.lang, { maximumFractionDigits: yDec, minimumFractionDigits: yDec })}</text>`)}
        <g clip-path="url(#${clipId})">${areas}${rules}${marks}</g>
        ${markers}
        ${xt.map((t) => svg`<text class="tick" x=${x(t)} y=${H - 6} text-anchor="middle">${this._time(t)}</text>`)}
        ${hx !== null ? svg`<line class="hover" x1=${hx} x2=${hx} y1=${M.t} y2=${M.t + ph}></line>` : nothing}
      </svg>`;
  }

  private _readout(): TemplateResult {
    const t = this._hover;
    const items = this.series.filter((s) => s.legend !== false && s.points.length).map((s) => {
      const last = s.points[s.points.length - 1][1];
      const v = t !== null ? this._valueAt(s, t) : isFinite(last) ? last : null;
      const sw = s.kind === "bars"
        ? html`<span class="sw box" style="background:${s.color}"></span>`
        : s.kind === "dots"
          ? html`<span class="sw round" style="background:${s.color}"></span>`
          : html`<span class="sw ln ${s.dashed ? "dashed" : ""}" style="border-color:${s.color}"></span>`;
      return html`<span class="it">${sw}${s.label}
        <b>${v === null ? "–" : this._fmt(v)}${this.unit ? html`&nbsp;${this.unit}` : nothing}</b></span>`;
    });
    const rules = this.rules.map((r) => html`<span class="it rl ${r.tone ?? "neutral"}"><span class="sw rule"></span>${r.label}
      <b>${this._fmt(r.y)}${this.unit ? html`&nbsp;${this.unit}` : nothing}</b></span>`);
    const areas = this.areas.filter((a) => a.label).map((a) => html`<span class="it"><span class="sw area"></span>${a.label}</span>`);
    let marker: TemplateResult | typeof nothing = nothing;
    if (t !== null && this.markers.length) {
      const tol = (this.end - this.start) / 60;
      const m = this.markers.find((mm) => Math.abs(mm.t - t) <= tol);
      if (m) marker = html`<span class="it mk"><span class="sw tri"></span>${m.label}</span>`;
    }
    return html`<div class="readout">
      <span class="when">${t !== null ? this._time(t) : ""}</span>
      ${items}${marker}${rules}${areas}
    </div>`;
  }

  static styles = css`
    :host { display: block; position: relative; min-width: 0; }
    svg { display: block; touch-action: pan-y; overflow: visible; font-family: inherit; }
    .readout { display: flex; flex-wrap: wrap; gap: 4px 14px; align-items: center; min-height: 20px;
      font-size: 12px; color: var(--secondary-text-color); margin-bottom: 6px; }
    .readout b { color: var(--primary-text-color); font-weight: 500; font-variant-numeric: tabular-nums; margin-left: 4px; }
    .when { color: var(--primary-text-color); font-variant-numeric: tabular-nums; min-width: 0; }
    .when:empty { display: none; }
    .it { display: inline-flex; align-items: center; white-space: nowrap; }
    .sw { display: inline-block; margin-right: 6px; flex: none; }
    .sw.ln { width: 16px; border-top: 2px solid; }
    .sw.ln.dashed { border-top-style: dashed; }
    .sw.box { width: 10px; height: 10px; border-radius: 2px; }
    .sw.round { width: 8px; height: 8px; border-radius: 50%; }
    .sw.rule { width: 16px; border-top: 1px dashed var(--secondary-text-color); }
    .rl.critical .sw.rule { border-top-color: var(--error-color, #db4437); }
    .sw.area { width: 12px; height: 10px; border-radius: 2px; background: var(--pg-good-area); }
    .sw.tri { width: 0; height: 0; border-left: 5px solid transparent; border-right: 5px solid transparent;
      border-bottom: 7px solid var(--primary-color); }
    .tick { font-size: 11px; fill: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
    .grid { stroke: var(--divider-color); stroke-width: 1; }
    .line { fill: none; stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
    .line.dashed { stroke-dasharray: 5 4; stroke-width: 1.5; opacity: 0.7; }
    .dot { stroke: var(--card-background-color, #fff); stroke-width: 2; }
    .bar.off { fill: var(--warning-color, #ffa000); }
    .area { fill: var(--pg-good-area); }
    .rule line { stroke: var(--secondary-text-color); stroke-width: 1; stroke-dasharray: 4 3; }
    .rule text { font-size: 11px; fill: var(--secondary-text-color); paint-order: stroke;
      stroke: var(--card-background-color, #fff); stroke-width: 3px; }
    .rule.critical line { stroke: var(--error-color, #db4437); }
    .rule.critical text { fill: var(--error-color, #db4437); }
    .span rect { fill: var(--primary-text-color); opacity: 0.025; }
    .span.s1 rect { opacity: 0.055; }
    .span.s2 rect { opacity: 0.025; }
    .span.s3 rect { opacity: 0.09; }
    .span.est rect { opacity: 0.015; }
    .span line { stroke: var(--divider-color); stroke-width: 1; }
    .span text { font-size: 11px; fill: var(--secondary-text-color); font-weight: 500; }
    .marker line { stroke: var(--primary-color); stroke-width: 1.5; }
    .marker path { fill: var(--primary-color); }
    .hover { stroke: var(--secondary-text-color); stroke-width: 1; stroke-dasharray: 3 3; }
    .empty { color: var(--secondary-text-color); font-size: 13px; padding: 14px 0; line-height: 1.45; }
  `;
}

if (!customElements.get("pg-plot")) customElements.define("pg-plot", PgPlot);
