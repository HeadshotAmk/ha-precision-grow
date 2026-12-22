import { html, nothing } from "lit";
import type { Series } from "../chart";
import { formValues, toNumber, type Ctx, type Tpl } from "../ctx";
import { fill } from "../i18n";
import { chartRange, onSubmit } from "./common";
import { SERIES } from "./charts";

export const ENERGY_HISTORY: Record<string, number> = { energy_cost_eur: 24 * 30 };

function noMeter(c: Ctx): string {
  return `${c.t.ui.no_power}. ${c.t.ui.no_power_hint}`;
}

function perDevice(c: Ctx): Tpl {
  const attrs = c.state("energy_total_kwh")?.attributes ?? {};
  const rows = Object.entries(attrs)
    .filter(([k, v]) => k.includes(".") && typeof v === "number")
    .map(([id, kwh]) => ({
      id,
      name: c.hass.states[id]?.attributes.friendly_name ?? id,
      kwh: kwh as number,
    }))
    .sort((a, b) => b.kwh - a.kwh);
  if (!rows.length) return html`<p class="empty">${c.grow.power_mapped ? c.t.no_data : noMeter(c)}</p>`;
  const max = rows[0].kwh || 1;
  return html`<div class="bars">
    ${rows.map((r) => html`
      <button class="bar" @click=${() => c.moreInfo(r.id)}>
        <span class="bname">${r.name}</span>
        <span class="btrack"><span style="width:${(r.kwh / max) * 100}%"></span></span>
        <span class="bval">${c.number(r.kwh, 2)} kWh</span>
      </button>`)}
  </div>`;
}

function recentCosts(c: Ctx): Tpl {
  const entries = (c.state("extra_costs_total")?.attributes.entries ?? []) as
    { date: string; amount: number; note?: string }[];
  if (!entries.length) return nothing;
  return html`<h3>${c.t.recent_costs}</h3>
    <ul class="list">
      ${[...entries].reverse().slice(0, 8).map((e) => html`
        <li><span>${c.date(e.date)}</span><span class="grow">${e.note || "–"}</span>
          <span>${c.money(e.amount)}</span></li>`)}
    </ul>`;
}

function harvestInfo(c: Ctx): Tpl {
  const h = c.state("cost_per_gram")?.attributes ?? {};
  if (h.dry_g == null) return nothing;
  return html`<div class="tiles">
    <div class="tile static"><span class="tlabel">${c.t.wet_g}</span><span class="tval">${c.number(h.wet_g, 0)} g</span></div>
    <div class="tile static"><span class="tlabel">${c.t.dry_g}</span><span class="tval">${c.number(h.dry_g, 0)} g</span></div>
    ${h.drying_loss_pct != null ? html`<div class="tile static"><span class="tlabel">${c.t.drying_loss}</span>
      <span class="tval">${c.number(h.drying_loss_pct, 1)} %</span></div>` : nothing}
  </div>`;
}

export function energyTab(c: Ctx): Tpl {
  const t = c.t;
  const cost: Series[] = [
    { label: t.cost_total, unit: "€", color: SERIES.s4, points: c.points("energy_cost_eur"), decimals: 2 },
  ];
  const [start, end] = chartRange(cost, 24 * 30);
  const submitCost = onSubmit(async (form) => {
    const v = formValues(form);
    const amount = toNumber(v.amount);
    if (amount === undefined) return false;
    return c.service("add_extra_cost", { amount, note: v.note ?? "" });
  });
  const submitHarvest = onSubmit(async (form) => {
    const v = formValues(form);
    const wet = toNumber(v.wet_g);
    const dry = toNumber(v.dry_g);
    if (wet === undefined || dry === undefined) return false;
    return c.service("set_harvest", { wet_g: wet, dry_g: dry, extra_cost: toNumber(v.extra_cost) ?? 0 });
  });

  // a grow measured before the meters were removed keeps its numbers
  const metered = c.grow.power_mapped !== false || (c.num("energy_total_kwh") ?? 0) > 0;
  const euro = (key: string, label: string) =>
    c.reading({ key, label, text: c.num(key) === null ? undefined : c.money(c.num(key)!) });
  const kwh = (key: string) =>
    c.reading({ key, label: t.kwh_total, value: c.num(key), unit: "kWh", decimals: 2 });
  return html`
    <div class="cols wide"><div class="col">
    <div class="card">
      <h2>${t.ui.costs}</h2>
      ${metered ? html`
        <h3>${t.cost_group_today}</h3>
        <div class="readings">
          ${kwh("energy_today_kwh")}
          ${euro("energy_today_cost_eur", t.energy_cost)}
        </div>
        <h3>${t.cost_group_total}</h3>
        <div class="readings">
          ${kwh("energy_total_kwh")}
          ${c.reading({ key: "energy_cost_eur", label: t.energy_cost,
            text: c.num("energy_cost_eur") === null ? undefined : c.money(c.num("energy_cost_eur")!),
            sub: c.num("daily_cost_eur") === null ? undefined : fill(t.cost_avg, { v: c.money(c.num("daily_cost_eur")!) }) })}
        </div>` : nothing}
      <h3>${t.cost_group_other}</h3>
      <div class="readings">
        ${euro("extra_costs_total", t.extras)}
        ${c.num("cost_per_gram") === null
          ? c.reading({ label: t.cost_per_gram, missing: { title: t.ui.after_harvest } })
          : euro("cost_per_gram", t.cost_per_gram)}
      </div>
      ${metered ? html`<h3>${t.chart_cost}</h3>
        <pg-chart .series=${cost} .start=${start} .end=${end} .lang=${c.lang} no-data=${t.no_data}></pg-chart>`
        : html`<p class="empty">${noMeter(c)}</p>`}
    </div>

    <div class="card">
      <h2>${t.log_cost}</h2>
      <form @submit=${submitCost}>
        <label>${t.amount}<input name="amount" inputmode="decimal" required pattern="-?[0-9]+([.,][0-9]+)?"></label>
        <label class="wide">${t.note}<input name="note" maxlength="200"></label>
        <button type="submit">${t.save}</button>
      </form>
      ${recentCosts(c)}
    </div>
    </div><div class="col">
    ${metered ? html`<div class="card">
      <h2>${t.kwh_per_device}</h2>
      ${perDevice(c)}
    </div>` : nothing}

    <div class="card">
      <h2>${t.harvest}</h2>
      ${harvestInfo(c)}
      <form @submit=${submitHarvest}>
        <label>${t.wet_g}<input name="wet_g" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
        <label>${t.dry_g}<input name="dry_g" inputmode="decimal" required pattern="[0-9]+([.,][0-9]+)?"></label>
        <label>${t.extra_cost}<input name="extra_cost" inputmode="decimal" pattern="[0-9]+([.,][0-9]+)?"></label>
        <button type="submit">${t.save}</button>
      </form>
    </div>
    </div></div>`;
}
