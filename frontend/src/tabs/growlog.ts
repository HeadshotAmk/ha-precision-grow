import { html, nothing } from "lit";
import { fill } from "../i18n";
import { formValues, type Ctx, type Tpl } from "../ctx";
import { onSubmit } from "./common";
import type { HomeAssistant, LogEvent, Photo, PhotosResponse } from "../types";

const DAY_MS = 86400 * 1000;
const MAX_PHOTO_BYTES = 20 * 1024 * 1024;
export const PHOTO_PAGE = 24;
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
  snapshot?: Record<string, number | string | null>;
  events?: LogEvent[];
}

/** Log event in the panel language; entries from older versions keep their English text. */
export function eventText(c: Ctx, e: LogEvent): string {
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

export type UploadError = "too_large" | "not_an_image" | "storage" | "not_found" | "failed";

export interface UploadState {
  /** Set while files are being sent. */
  busy?: { n: number; total: number };
  done: number;
  /** At least one photo is only stored locally for now. */
  pending: boolean;
  errors: Partial<Record<UploadError, string[]>>;
}

export interface GrowLogView {
  /** undefined until the first answer. */
  photos?: PhotosResponse;
  upload?: UploadState;
  limit: number;
  /** Name of the photo in the large view. */
  open: string | null;
  show: (name: string | null) => void;
  more: () => void;
  add: (files: File[]) => void;
}

async function uploadOne(hass: HomeAssistant, entryId: string, file: File): Promise<{ error?: UploadError; pending?: boolean }> {
  if (file.size > MAX_PHOTO_BYTES) return { error: "too_large" };
  const body = new FormData();
  body.append("file", file);
  try {
    const res = await hass.fetchWithAuth(`/api/precision_grow/photo/${entryId}`, { method: "POST", body });
    if (res.ok) return { pending: !!(await res.json()).pending };
    // a proxy may answer without JSON: fall back to the status
    const byStatus: Record<number, UploadError> = { 404: "not_found", 413: "too_large", 415: "not_an_image", 507: "storage" };
    const code = (await res.json().catch(() => null))?.error as UploadError | undefined;
    return { error: code && Object.values(byStatus).includes(code) ? code : byStatus[res.status] ?? "failed" };
  } catch {
    return { error: "failed" };
  }
}

/** One request per file, one after another; reports the state after each step. */
export async function uploadPhotos(
  hass: HomeAssistant, entryId: string, files: File[], report: (state: UploadState) => void,
): Promise<void> {
  const state: UploadState = { done: 0, pending: false, errors: {} };
  for (const [i, file] of files.entries()) {
    report({ ...state, busy: { n: i + 1, total: files.length } });
    const res = await uploadOne(hass, entryId, file);
    if (res.error) state.errors[res.error] = [...(state.errors[res.error] ?? []), file.name];
    else {
      state.done++;
      state.pending ||= !!res.pending;
    }
  }
  report({ ...state });
}

function photoLabel(c: Ctx, p: Photo): string {
  return [c.date(p.date), p.day != null ? `${c.t.day} ${p.day}` : ""].filter(Boolean).join(", ");
}

function thumb(c: Ctx, view: GrowLogView, p: Photo, caption = false): Tpl {
  const alt = `${fill(c.t.photos.alt, { date: photoLabel(c, p) })}${p.comment ? `: ${p.comment}` : ""}`;
  return html`<button type="button" class="thumb" @click=${() => view.show(p.name)}>
    <img src=${p.thumb} alt=${alt} loading="lazy">
    ${caption ? html`<span>${c.date(p.date)}</span>${p.day != null ? html`<span>${c.t.day} ${p.day}</span>` : nothing}` : nothing}
  </button>`;
}

function photoButton(c: Ctx, view: GrowLogView): Tpl {
  const t = c.t.photos;
  const up = view.upload;
  const busy = up?.busy;
  const errors = Object.entries(up?.errors ?? {}) as [UploadError, string[]][];
  const pick = (ev: Event) => {
    const input = ev.target as HTMLInputElement;
    const files = Array.from(input.files ?? []);
    input.value = ""; // the same file can be chosen again
    if (files.length) view.add(files);
  };
  // capture asks for the rear camera; shown on touch devices only (CSS)
  return html`<div class="upload">
    <input id="pg-photo-camera" class="filein camera" type="file" accept="image/jpeg,image/png,image/webp" capture="environment"
      ?disabled=${!!busy} @change=${pick}>
    <label class="filebtn camera" for="pg-photo-camera">${t.take}</label>
    <input id="pg-photo-file" class="filein" type="file" accept="image/jpeg,image/png,image/webp" multiple
      ?disabled=${!!busy} @change=${pick}>
    <label class="filebtn" for="pg-photo-file">${busy ? fill(t.uploading, { n: busy.n, total: busy.total }) : t.add}</label>
    <div class="upstate" role="status">
      ${busy ? html`<span class="vh">${fill(t.uploading, { n: busy.n, total: busy.total })}</span>`
        : up?.done ? html`<div class="alert">${fill(t.uploaded, { n: up.done })}${up.pending ? ` ${t.uploaded_local}` : ""}</div>`
        : nothing}
    </div>
    ${!busy && errors.length ? html`<div class="upstate" role="alert">
      ${errors.map(([kind, names]) => html`<div class="alert critical">${t.errors[kind]} (${names.join(", ")})</div>`)}
    </div>` : nothing}
  </div>`;
}

function lightbox(c: Ctx, view: GrowLogView): Tpl {
  const t = c.t.photos;
  const list = view.photos?.photos ?? [];
  const i = list.findIndex((p) => p.name === view.open);
  const p = list[i];
  const step = (d: number) => view.show(list[(i + d + list.length) % list.length].name);
  const close = (ev: Event) => (ev.target as HTMLElement).closest("dialog")!.close();
  // a click on the dialog itself (not on its content) is a click on the backdrop
  const backdrop = (ev: Event) => {
    if (ev.target === ev.currentTarget) (ev.target as HTMLDialogElement).close();
  };
  const keys = (ev: KeyboardEvent) => {
    if (p && list.length > 1 && (ev.key === "ArrowLeft" || ev.key === "ArrowRight")) step(ev.key === "ArrowLeft" ? -1 : 1);
  };
  return html`<dialog class="lightbox" aria-label=${t.title} @click=${backdrop} @keydown=${keys} @close=${() => view.show(null)}>
    ${p ? html`<div class="lbox">
      <div class="cardhead">
        <div class="edate">${photoLabel(c, p)}</div>
        <button type="button" class="action" autofocus @click=${close}>${t.close}</button>
      </div>
      <img src=${p.full} alt=${p.comment || fill(t.alt, { date: photoLabel(c, p) })}>
      ${p.comment ? html`<div>${p.comment}</div>` : nothing}
      <div class="actions">
        ${list.length > 1 ? html`
          <button type="button" class="action" @click=${() => step(-1)}>${t.prev}</button>
          <button type="button" class="action" @click=${() => step(1)}>${t.next}</button>` : nothing}
        <a href=${p.full} target="_blank" rel="noopener">${t.original}</a>
      </div>
    </div>` : nothing}
  </dialog>`;
}

function photoCard(c: Ctx, view: GrowLogView): Tpl {
  const t = c.t.photos;
  const list = view.photos?.photos;
  const storage = view.photos?.storage;
  return html`<div class="card wide">
    <h2>${t.title}</h2>
    ${storage?.away ? html`<div class="alert warning photonote">${t.away}</div>`
      : storage && storage.pending > 0 ? html`<div class="alert photonote">${fill(t.pending, { n: storage.pending })}</div>`
      : nothing}
    ${!list ? html`<p class="muted">${c.t.loading}</p>`
      : !list.length ? html`<p class="empty">${t.empty}</p>`
      : html`<div class="photos">${list.slice(0, view.limit).map((p) => thumb(c, view, p, true))}</div>`}
    ${list && list.length > view.limit
      ? html`<div class="actions"><button type="button" class="action" @click=${view.more}>${t.more}</button></div>` : nothing}
    ${lightbox(c, view)}
  </div>`;
}

function diaryList(c: Ctx, view: GrowLogView): Tpl {
  const entries = (c.state("diary_count")?.attributes.entries ?? []) as DiaryEntry[];
  if (!entries.length) return html`<p class="muted">${c.t.no_entries}</p>`;
  return html`<div class="diary">
    ${entries.map((e) => {
      const photos = (view.photos?.photos ?? []).filter((p) => p.date === e.date);
      return html`<div class="entry">
      <div>
        <div class="edate">${c.date(e.date)}</div>
        ${e.comment ? html`<div>${e.comment}</div>` : nothing}
        ${(e.events ?? []).map((ev) => html`<div class="ev"><span>${ev.ts?.slice(11, 16) ?? ""}</span><span>${eventText(c, ev)}</span></div>`)}
        ${photos.length ? html`<div class="ethumbs">${photos.map((p) => thumb(c, view, p))}</div>` : nothing}
        <div class="muted small">${snapshotLine(c, e.snapshot)}</div>
      </div>
    </div>`;
    })}
  </div>`;
}

export function growLogTab(c: Ctx, view: GrowLogView): Tpl {
  const t = c.t;
  const submit = onSubmit(async (form) => {
    const v = formValues(form);
    if (!v.comment) return false;
    return c.service("add_diary_entry", { comment: v.comment });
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
        <button type="submit">${t.save}</button>
      </form>
      ${photoButton(c, view)}
    </div>

    ${photoCard(c, view)}

    <div class="card wide">
      <h2>${t.diary}</h2>
      ${diaryList(c, view)}
    </div>`;
}
