// "Log the tank": what was filled in and what the tank measures now (service
// precision_grow.log_tank_fill). EC and pH are never prefilled, they must be measured.

import { html, nothing } from "lit";
import { formValues, toNumber, type Ctx, type Tpl } from "../ctx";
import { fill } from "../i18n";
import { onSubmit } from "./common";

const NUM = "[0-9]+([.,][0-9]+)?";
const DOSES = ["micro_ml", "bloom_ml", "calmag_ml"] as const;

export type TankRefill = Record<"added_l" | (typeof DOSES)[number], number>;

/** pH band of the last mixing step of the calculator. */
export function mixPhBand(c: Ctx): [number, number] | null {
  const ph = ((c.state("mix_micro_ml")?.attributes.order ?? []) as { key: string; params?: Record<string, number> }[])
    .find((o) => o.key === "adjust_ph")?.params;
  return ph?.low != null && ph?.high != null ? [ph.low, ph.high] : null;
}

/** Put the calculated refill into the form below ``root`` and scroll to it; values stay editable. */
export function fillTankForm(root: ParentNode, refill: TankRefill, lang: string): void {
  const form = root.querySelector("form.tankform");
  if (!form) return;
  for (const [name, value] of Object.entries(refill)) {
    const input = form.querySelector(`input[name="${name}"]`) as HTMLInputElement;
    input.value = value.toLocaleString(lang, { maximumFractionDigits: 1, useGrouping: false });
  }
  form.scrollIntoView?.({ behavior: "smooth", block: "center" });
}

export function tankCard(c: Ctx): Tpl {
  const t = c.t;
  const u = t.tank;
  const target = c.num("mix_target_ec");
  const band = mixPhBand(c);
  const hint = (goal: string | undefined, live: number | null) => [
    goal ? `${t.target} ${goal}` : "",
    live !== null ? fill(u.live, { v: c.number(live, 2, true) }) : "",
  ].filter(Boolean).join(" · ");
  const ecHint = hint(target !== null ? c.number(target, 2, true) : undefined, c.num("ec"));
  const phHint = hint(band ? `${c.number(band[0], 1, true)}–${c.number(band[1], 1, true)}` : undefined, c.num("ph"));
  const submit = onSubmit(async (form) => {
    const v = formValues(form);
    const data: Record<string, unknown> = {
      added_l: toNumber(v.added_l), ec: toNumber(v.ec), ph: toNumber(v.ph), note: v.note ?? "",
    };
    // without a refill nothing was dosed
    if ((data.added_l as number) > 0) {
      for (const key of DOSES) {
        const ml = toNumber(v[key]);
        if (ml !== undefined) data[key] = ml;
      }
    }
    return c.service("log_tank_fill", data);
  });
  const input = (name: string, label: string, required: boolean, note?: string) => html`<label>${label}
    <input name=${name} inputmode="decimal" pattern=${NUM} ?required=${required}>
    ${note ? html`<small>${note}</small>` : nothing}</label>`;
  return html`<div class="card">
    <h2>${u.title}</h2>
    <form class="tankform" @submit=${submit}>
      ${input("added_l", u.added, true, u.added_hint)}
      ${input("ec", u.ec, true, ecHint)}
      ${input("ph", u.ph, true, phHint)}
      ${input("micro_ml", `Micro (mL, ${u.optional})`, false)}
      ${input("bloom_ml", `Bloom (mL, ${u.optional})`, false)}
      ${input("calmag_ml", `CalMag (mL, ${u.optional})`, false)}
      <label class="wide">${t.note}<input name="note" maxlength="200"></label>
      <button type="submit">${t.save}</button>
    </form>
    <p class="muted">${u.hint}</p>
  </div>`;
}
