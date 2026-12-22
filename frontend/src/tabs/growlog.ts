import { html, nothing } from "lit";
import { fill } from "../i18n";
import { formValues, type Ctx, type Tpl } from "../ctx";
import { onSubmit } from "./common";

const DAY_MS = 86400 * 1000;
export const PHASE_COLORS: Record<string, string> = {
  seedling: "#b2dfdb", clone: "#90caf9", veg: "#81c784", stretch: "#fff176", bulk: "#ffb74d", ripen: "#e57373", drying: "#a1887f",
};

function dayCount(c: Ctx, n: number): string {
  return n === 1 ? c.t.one_day : `${c.number(n, 0)} ${c.t.days}`;
}

function dayStart(iso: string): number {
  return new Date(`${iso}T00:00:00`).getTime();
}

function timeline(c: Ctx): Tpl {
  const segs = c.grow.phase_timeline ?? [];
  if (!segs.length) return nothing;
  const startIso = c.grow.start_date && c.grow.start_date < segs[0].date ? c.grow.start_date : segs[0].date;
  const t0 = dayStart(startIso);
  const tEnd = Math.max(Date.now(), t0 + DAY_MS);
  const total = tEnd - t0;
  // Gap between grow start and the first known phase (older grows): unknown.
  const parts: { phase: string | null; from: number; to: number }[] = [];
  if (dayStart(segs[0].date) > t0) parts.push({ phase: null, from: t0, to: dayStart(segs[0].date) });
  segs.forEach((s, i) => {
    const to = i + 1 < segs.length ? dayStart(segs[i + 1].date) : tEnd;
    parts.push({ phase: s.phase, from: dayStart(s.date), to });
  });
  const days = (ms: number) => Math.max(1, Math.round(ms / DAY_MS));
  return html`
    <div class="timeline">
      ${parts.map((p) => html`<div class="seg" title=${p.phase ? c.t.phases[p.phase] ?? p.phase : "?"}
        style="flex:${(p.to - p.from) / total};background:${p.phase ? PHASE_COLORS[p.phase] ?? "#bdbdbd" : "var(--divider-color)"}"></div>`)}
    </div>
    <ul class="list">
      ${parts.filter((p) => p.phase).map((p) => html`<li>
        <span class="swatch" style="background:${PHASE_COLORS[p.phase!] ?? "#bdbdbd"}"></span>
        <span class="grow">${c.t.phases[p.phase!] ?? p.phase}</span>
        <span>${c.t.since} ${c.date(new Date(p.from).toISOString())}</span>
        <span>${dayCount(c, days(p.to - p.from))}</span></li>`)}
    </ul>`;
}

function nextEvent(c: Ctx): Tpl {
  const st = c.state("next_training_event");
  if (!st || st.state === "unknown" || st.state === "unavailable") return nothing;
  const n = st.attributes.in_days;
  const when = n == null ? "" : n <= 0 ? c.t.today : n === 1 ? c.t.ui.tomorrow : fill(c.t.in_days, { n });
  return c.tile("next_training_event", c.t.ui.next_training, { value: c.t.training[st.state] ?? st.state, sub: when });
}

interface DiaryEntry {
  date: string;
  comment?: string;
  thumb?: string | null;
  snapshot?: Record<string, number | string | null>;
  events?: LogEvent[];
}

interface LogEvent { ts?: string; type?: string; text: string; key?: string; params?: Record<string, any> }

/** Log event in the panel language; entries from older versions keep their English text. */
function eventText(c: Ctx, e: LogEvent): string {
  const tpl = e.key ? c.t.events[e.key] : undefined;
  if (!tpl) return e.text;
  const t = c.t;
  const p = e.params ?? {};
  const name = (v: unknown) => t.phases[v as string] ?? (v === "auto" ? t.ui.climate_mode_auto : t.climate_states[v as string]) ?? String(v ?? "");
  const n = (v: unknown, d: number) => (typeof v === "number" ? c.number(v, d, d === 2) : "–");
  const doses = ([["CalMag", p.calmag_ml], ["Micro", p.micro_ml], ["Bloom", p.bloom_ml]] as const)
    .filter(([, v]) => v).map(([k, v]) => `${k} ${n(v, 1)}`).join(" · ");
  const extra = [
    e.key === "runoff" && p.volume_ml ? `${n(p.volume_ml, 0)} mL` : "",
    e.key === "tank_fill" && doses ? `${doses} mL` : "",
    e.key === "runoff" && !p.fresh ? t.ui.aged : "",
    p.note ?? "",
  ].filter(Boolean).join(", ");
  return fill(tpl, {
    from: name(p.from), to: name(p.to), shots: p.shots ?? "", ml: p.ml ?? "",
    pot: p.pot ?? "", g: n(p.g, 0), min: n(p.min, 0),
    status: t.flush_states[p.status] ?? p.status ?? "", plant: c.plant(p.pot, p.name),
    l: n(p.added_l ?? p.volume_l, 1), ec: n(p.ec, 2), ph: n(p.ph, 2),
  }) + (extra ? ` (${extra})` : "");
}

function snapshotLine(c: Ctx, s: DiaryEntry["snapshot"]): string {
  if (!s) return "";
  const parts: string[] = [];
  if (s.phase) parts.push(c.t.phases[s.phase as string] ?? String(s.phase));
  if (s.day_total != null) parts.push(`${c.t.day} ${s.day_total}`);
  if (typeof s.temp === "number") parts.push(`${c.number(s.temp, 1)} °C`);
  if (typeof s.humidity === "number") parts.push(`${c.number(s.humidity, 0)} %`);
  if (typeof s.vpd === "number") parts.push(`VPD ${c.number(s.vpd, 2)}`);
  if (typeof s.dryback_pct === "number") parts.push(`${c.t.dryback} ${c.number(s.dryback_pct, 1)} %`);
  return parts.join(" · ");
}

function diaryList(c: Ctx): Tpl {
  const entries = (c.state("diary_count")?.attributes.entries ?? []) as DiaryEntry[];
  if (!entries.length) return html`<p class="muted">${c.t.no_entries}</p>`;
  return html`<div class="diary">
    ${entries.map((e) => html`<div class="entry">
      ${e.thumb ? html`<img src=${e.thumb} alt="" loading="lazy">` : nothing}
      <div>
        <div class="edate">${c.date(e.date)}</div>
        ${e.comment ? html`<div>${e.comment}</div>` : nothing}
        ${(e.events ?? []).map((ev) => html`<div class="ev"><span>${ev.ts?.slice(11, 16) ?? ""}</span><span>${eventText(c, ev)}</span></div>`)}
        <div class="muted small">${snapshotLine(c, e.snapshot)}</div>
      </div>
    </div>`)}
  </div>`;
}

export function growLogTab(c: Ctx): Tpl {
  const t = c.t;
  const submit = onSubmit(async (form) => {
    const v = formValues(form);
    if (!v.comment && !v.image) return false;
    return c.service("add_diary_entry", { comment: v.comment ?? "", image: v.image ?? "" });
  });
  return html`
    <div class="card">
      <h2>${t.phase_timeline}</h2>
      ${timeline(c)}
      <div class="tiles two">
        ${nextEvent(c)}
        ${c.num("flower_day") !== null ? c.tile("flower_day", c.t.flower_day, { value: c.number(c.num("flower_day")!, 0) }) : nothing}
      </div>
    </div>

    <div class="card">
      <h2>${t.diary_today}</h2>
      <form @submit=${submit}>
        <label class="wide">${t.comment}<textarea name="comment" rows="3" maxlength="1000"></textarea></label>
        <label class="wide">${t.image}<input name="image" maxlength="500" placeholder="/media/..."></label>
        <button type="submit">${t.save}</button>
      </form>
    </div>

    <div class="card wide">
      <h2>${t.diary}</h2>
      ${diaryList(c)}
    </div>`;
}
