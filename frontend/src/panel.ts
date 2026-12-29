// Precision Grow sidebar panel: HA toolbar with grow selector, tab bar, the
// grow's status tag (phase, steering, today's day phases) and the tab body.

import { LitElement, css, html, nothing, type TemplateResult } from "lit";
import "./chart";
import "./plot";
import { Ctx, entityCall, pressButton, type Tpl } from "./ctx";
import { fill, strings, type Strings } from "./i18n";
import { dayPhases } from "./tabs/charts";
import { CLIMATE_HISTORY, climateTab } from "./tabs/climate";
import { growLogTab, PHASE_COLORS, PHOTO_PAGE, uploadPhotos, type UploadState } from "./tabs/growlog";
import { irrigationHistory, irrigationTab } from "./tabs/irrigation";
import { NUTRIENTS_HISTORY, nutrientsTab } from "./tabs/nutrients";
import { OVERVIEW_HISTORY, overviewTab } from "./tabs/overview";
import { REPORTS_HISTORY, reportsTab } from "./tabs/reports";
import { ROOTZONE_HISTORY, rootzoneTab } from "./tabs/rootzone";
import { repotBanner } from "./tabs/repot";
import { settingsTab } from "./tabs/settings";
import { flushWaiting, workActive, onlyBucketFull } from "./tabs/todo";
import type { DailyReport, Grow, History, HomeAssistant, Photo, PhotosResponse } from "./types";

const REFRESH_MS = 5 * 60 * 1000;
// While repotting the settings show the live scale reading and the finished steps
const REPOT_REFRESH_MS = 10 * 1000;
const HOUR_MS = 3600 * 1000;
// The recorder keeps states for 10 days by default; longer charts start with statistics.
const STATES_HOURS = 9 * 24;
const STORAGE_GROW = "precision_grow_panel_grow";
const STORAGE_TAB = "precision_grow_panel_tab";

type TabId = "overview" | "irrigation" | "rootzone" | "climate" | "nutrients" | "log" | "reports" | "settings";
const PHOTO_LINK_MS = 6 * 3600 * 1000;
const TABS: TabId[] = ["overview", "irrigation", "rootzone", "climate", "nutrients", "log", "reports", "settings"];
type HistorySpec = (grow: Grow) => Record<string, number> | null;
const TAB_HISTORY: Record<TabId, HistorySpec> = {
  overview: () => OVERVIEW_HISTORY,
  irrigation: (g) => irrigationHistory({ grow: g }),
  rootzone: () => ROOTZONE_HISTORY,
  climate: () => CLIMATE_HISTORY,
  nutrients: () => NUTRIENTS_HISTORY,
  log: () => null,
  reports: () => REPORTS_HISTORY,
  settings: () => null,
};
const LEGACY_TABS: Record<string, TabId> = { energy: "reports" };

function storedTab(): TabId {
  const raw = localStorage.getItem(STORAGE_TAB) ?? "";
  const tab = (LEGACY_TABS[raw] ?? raw) as TabId;
  return TABS.includes(tab) ? tab : "overview";
}

class PrecisionGrowPanel extends LitElement {
  static properties = {
    hass: { attribute: false },
    narrow: { type: Boolean },
    _grows: { state: true },
    _selected: { state: true },
    _tab: { state: true },
    _error: { state: true },
    _history: { state: true },
    _reports: { state: true },
    _reportDate: { state: true },
    _photos: { state: true },
    _uploads: { state: true },
    _photoOpen: { state: true },
    _photoLimit: { state: true },
  };

  hass!: HomeAssistant;
  narrow = false;
  private _grows: Grow[] | null = null;
  private _selected: string | null = localStorage.getItem(STORAGE_GROW);
  private _tab: TabId = storedTab();
  private _error: string | null = null;
  private _history: History = {};
  /** Daily reports per entry_id, newest first. */
  private _reports: Record<string, DailyReport[]> = {};
  /** Day shown in the report card; null = the newest. */
  private _reportDate: string | null = null;
  /** Grow log photos and upload state per entry_id. */
  private _photos: Record<string, PhotosResponse> = {};
  private _photoLinks = new Map<string, { at: number; thumb: string; full: string }>();
  private _uploads: Record<string, UploadState> = {};
  private _photoOpen: string | null = null;
  private _photoLimit = PHOTO_PAGE;
  private _timer?: number;
  private _repotTimer?: number;
  private _shownTab?: HTMLElement;

  constructor() {
    super();
    this.addEventListener("pg-tab", (ev: Event) => {
      const tab = (ev as CustomEvent).detail?.tab as TabId;
      if (TABS.includes(tab)) {
        this._setTab(tab);
        this.renderRoot.querySelector(".content")?.scrollIntoView?.({ block: "start" });
      }
    });
  }

  /**
   * Deep link of the push message: ?tab=reports&grow=<entry_id>. Waits for the
   * grows; neither tab nor grow is stored, a reload keeps the user's own choice.
   */
  private _applyLink(): boolean {
    if (!this._grows || !location.pathname.startsWith("/precision-grow")) return false;
    const query = new URLSearchParams(location.search);
    const tab = query.get("tab") as TabId | null;
    const grow = query.get("grow");
    if (tab === null && grow === null) return false;
    if (tab && TABS.includes(tab)) {
      if (tab !== this._tab) this._history = {};
      this._tab = tab;
    }
    if (grow && this._grows.some((g) => g.entry_id === grow)) this._selected = grow;
    this._reportDate = null;
    this._resetPhotos();
    history.replaceState(history.state, "", location.pathname);
    return true;
  }

  private _onLocation = (): void => {
    if (this._applyLink()) this._refresh();
  };

  connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener("location-changed", this._onLocation);
    this._onLocation();
    this._timer = window.setInterval(() => this._refresh(), REFRESH_MS);
    this._repotTimer = window.setInterval(() => {
      if (this._tab === "settings" && this._grow?.repot) this._refresh();
    }, REPOT_REFRESH_MS);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    window.removeEventListener("location-changed", this._onLocation);
    if (this._timer) window.clearInterval(this._timer);
    if (this._repotTimer) window.clearInterval(this._repotTimer);
  }

  protected firstUpdated(): void {
    this._refresh();
  }

  protected updated(): void {
    // the open photo is gone (other grow, reload): do not leave an empty dialog
    const dialog = this.renderRoot.querySelector<HTMLDialogElement>("dialog.lightbox");
    if (dialog?.open && !dialog.firstElementChild) dialog.close();
    this.toggleAttribute("dark", !!this.hass?.themes?.darkMode);
    // Phones show four of eight tabs: bring the active one into view
    const active = this.renderRoot.querySelector<HTMLElement>(".tabs button.active");
    if (active && active !== this._shownTab) {
      this._shownTab = active;
      const bar = active.parentElement!;
      bar.scrollLeft = active.offsetLeft - (bar.clientWidth - active.offsetWidth) / 2;
    }
  }

  private get _t(): Strings {
    return strings(this.hass?.locale?.language ?? this.hass?.language);
  }

  private get _grow(): Grow | undefined {
    if (!this._grows?.length) return undefined;
    return this._grows.find((g) => g.entry_id === this._selected) ?? this._grows[0];
  }

  private async _refresh(): Promise<void> {
    if (!this.hass) return;
    try {
      const res = await this.hass.callWS<{ grows: Grow[] }>({ type: "precision_grow/grows" });
      this._grows = res.grows;
      this._error = null;
    } catch (err: any) {
      this._error = `${this._t.error}: ${err?.message ?? err}`;
      return;
    }
    this._applyLink();
    await Promise.all([this._loadHistory(), this._loadReports(), this._loadPhotos()]);
  }

  private async _loadReports(): Promise<void> {
    const id = this._grow?.entry_id;
    if (!id || this._tab !== "reports") return;
    let reports: DailyReport[];
    try {
      const res = await this.hass.callWS<{ reports: DailyReport[] }>({ type: "precision_grow/reports", entry_id: id });
      reports = res.reports;
    } catch {
      // older integration without the command, or a failed call: keep what is there
      reports = this._reports[id] ?? [];
    }
    // stored per grow: a late answer never shows up under another one
    this._reports = { ...this._reports, [id]: reports };
  }

  private async _loadPhotos(id = this._tab === "log" ? this._grow?.entry_id : undefined): Promise<void> {
    if (!id) return;
    let photos: PhotosResponse;
    try {
      photos = await this.hass.callWS<PhotosResponse>({ type: "precision_grow/photos", entry_id: id });
      photos.photos = photos.photos.map((p) => this._keepLinks(`${id}/${p.name}`, p));
    } catch {
      // older integration without the command, or a failed call: keep what is there
      photos = this._photos[id] ?? { photos: [], storage: { path: "", away: false, pending: 0 } };
    }
    this._photos = { ...this._photos, [id]: photos };
  }

  /** Every answer signs new links: keep the known ones (valid 12 h), else all images load again. */
  private _keepLinks(key: string, photo: Photo): Photo {
    let known = this._photoLinks.get(key);
    if (!known || Date.now() - known.at > PHOTO_LINK_MS) {
      known = { at: Date.now(), thumb: photo.thumb, full: photo.full };
      this._photoLinks.set(key, known);
    }
    return { ...photo, thumb: known.thumb, full: known.full };
  }

  /** The grow is fixed at the start: switching grows does not move the upload. */
  private async _addPhotos(id: string, files: File[]): Promise<void> {
    await uploadPhotos(this.hass, id, files, (state) => (this._uploads = { ...this._uploads, [id]: state }));
    await this._loadPhotos(id);
  }

  private async _showPhoto(name: string | null): Promise<void> {
    this._photoOpen = name;
    if (name === null) return;
    await this.updateComplete;
    const dialog = this.renderRoot.querySelector<HTMLDialogElement>("dialog.lightbox");
    if (dialog && !dialog.open) dialog.showModal();
  }

  private _resetPhotos(): void {
    this._photoOpen = null;
    this._photoLimit = PHOTO_PAGE;
  }

  private async _loadHistory(): Promise<void> {
    const grow = this._grow;
    const spec = grow ? TAB_HISTORY[this._tab](grow) : null;
    if (!grow || !spec) return;
    // one recorder call per time window
    const byHours = new Map<number, string[]>();
    for (const [key, hours] of Object.entries(spec)) {
      const id = grow.entities[key];
      if (!id) continue;
      byHours.set(hours, [...(byHours.get(hours) ?? []), id]);
    }
    if (!byHours.size) {
      this._history = {};
      return;
    }
    const end = Date.now();
    try {
      const parts = await Promise.all([...byHours.entries()].map(async ([hours, ids]) => {
        const states = await this.hass.callWS<History>({
          type: "history/history_during_period",
          start_time: new Date(end - Math.min(hours, STATES_HOURS) * HOUR_MS).toISOString(),
          end_time: new Date(end).toISOString(),
          entity_ids: ids,
          minimal_response: true,
          no_attributes: true,
          significant_changes_only: false,
        });
        return hours > STATES_HOURS ? this._withStatistics(states, ids, end - hours * HOUR_MS) : states;
      }));
      this._history = Object.assign({}, ...parts);
    } catch {
      // history integration missing or recorder disabled: charts show their empty state
      this._history = {};
    }
  }

  /** Put the hourly long-term statistics in front of the recorded states. */
  private async _withStatistics(states: History, ids: string[], start: number): Promise<History> {
    let stats: Record<string, { start: number; mean?: number | null; state?: number | null }[]> = {};
    try {
      stats = await this.hass.callWS({
        type: "recorder/statistics_during_period",
        start_time: new Date(start).toISOString(),
        statistic_ids: ids,
        period: "hour",
        types: ["mean", "state"],
      });
    } catch {
      return states; // no recorder statistics: show what the states cover
    }
    const out: History = { ...states };
    for (const id of ids) {
      const known = states[id] ?? [];
      const first = known.length ? known[0].lu : Infinity;
      const older = (stats[id] ?? [])
        .map((r) => ({ s: String(r.mean ?? r.state ?? ""), lu: r.start / 1000 }))
        .filter((r) => r.s !== "" && r.lu < first);
      // no hourly mean = the sensor was away: mark the gap for the charts
      const gaps = older.flatMap((r, i) =>
        i && r.lu - older[i - 1].lu > 1.5 * 3600 ? [{ s: "unavailable", lu: older[i - 1].lu + 3600 }, r] : [r]);
      out[id] = [...gaps, ...known];
    }
    return out;
  }

  /** Called by the tabs after a service call. */
  reload(): void {
    this._refresh();
  }

  private _select(ev: Event): void {
    this._selected = (ev.target as HTMLSelectElement).value;
    localStorage.setItem(STORAGE_GROW, this._selected);
    this._reportDate = null;
    this._resetPhotos();
    this._refresh();
  }

  private _setTab(tab: TabId): void {
    if (tab === this._tab) return;
    this._tab = tab;
    localStorage.setItem(STORAGE_TAB, tab);
    this._history = {};
    this._resetPhotos();
    // finished upload messages do not come back with the tab
    this._uploads = Object.fromEntries(Object.entries(this._uploads).filter(([, u]) => u.busy));
    this._refresh(); // phase timeline / targets may have changed, then history
  }

  // --- render --------------------------------------------------------------

  private _toolbar(grow: Grow | undefined): TemplateResult {
    const t = this._t;
    return html`
      <div class="toolbar">
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <div class="title">Precision Grow</div>
        ${this._grows && this._grows.length > 1
          ? html`<select class="growsel" @change=${this._select} aria-label="Grow">
              ${this._grows.map((g) => html`<option value=${g.entry_id}
                ?selected=${g.entry_id === grow?.entry_id}>${g.title}</option>`)}
            </select>`
          : grow ? html`<div class="growname">${grow.title}</div>` : nothing}
      </div>
      ${grow ? html`<nav class="tabs" role="tablist">
        ${TABS.map((id) => html`<button role="tab" aria-selected=${id === this._tab}
          class=${id === this._tab ? "active" : ""} @click=${() => this._setTab(id)}>${t.tabs[id]}</button>`)}
      </nav>` : nothing}`;
  }

  /** The grow's tag: phase colour band, phase and week, steering, today's P0-P3. */
  private _status(c: Ctx): Tpl {
    const t = this._t;
    const u = t.ui;
    const g = c.grow;
    if (flushWaiting(c)) return html`${this._flushBanner(c)}${repotBanner(c)}${workActive(c) ? this._workBanner(c) : nothing}`;
    if (g.repot) return repotBanner(c);
    if (workActive(c)) return this._workBanner(c);
    const week = c.num("week_in_phase");
    const day = c.num("day_in_phase");
    const total = c.num("day_total");
    const mode = c.state("steering_mode")?.state;
    const pPhase = c.state("p_phase")?.state ?? g.history?.day?.phase ?? null;
    const auto = c.state("auto_irrigation");
    const locked = c.state("irrigation_locked")?.state === "on";
    const paused = c.state("steering_status")?.state === "pot_off";
    const alert = c.state("alert_level");
    const count = alert?.attributes.count ?? 0;
    const when = [week !== null ? fill(u.week, { n: week }) : "", day !== null ? fill(u.day_n, { n: day }) : ""].filter(Boolean).join(", ");
    return html`<section class="status wide" style="--phase:${PHASE_COLORS[g.phase] ?? "var(--divider-color)"}">
      <div class="srow">
        <div class="sphase">
          <span class="pname">${t.phases[g.phase] ?? g.phase}</span>
          ${when ? html`<span class="pweek">${when}</span>` : nothing}
          ${total !== null ? html`<span class="pday">${fill(u.grow_day, { n: total })}</span>` : nothing}
        </div>
        <div class="chips">
          ${mode ? html`<button class="chip" @click=${() => c.moreInfo("steering_mode")}>${t.modes[mode] ?? mode}</button>` : nothing}
          ${pPhase ? html`<button class="chip" title=${u.p_desc[pPhase] ?? ""} @click=${() => c.moreInfo("p_phase")}>${pPhase} ${u.p_short[pPhase] ?? ""}</button>` : nothing}
          ${auto ? html`<button class="chip ${paused ? "warning" : locked ? "critical" : auto.state === "on" ? "on" : ""}"
            @click=${() => c.goTab("irrigation")}><span class="led"></span>${paused ? u.paused : locked ? (onlyBucketFull(c) ? u.emergency_only : u.locked) : auto.state === "on" ? u.auto_on : u.auto_off}</button>` : nothing}
          ${alert ? html`<button class="chip ${alert.state}" @click=${() => c.moreInfo("alert_level")}>
            ${count ? `${t.alerts}: ${count}` : t.no_alerts}</button>` : nothing}
          ${g.pots?.length ? pressButton(c, "work_start", u.work_start) : nothing}
        </div>
      </div>
      ${this._tab === "overview" || this._tab === "irrigation" ? this._dayStrip(c) : nothing}
    </section>`;
  }

  /** Plant work replaces the header on every tab, so nobody forgets to end it. */
  private _workBanner(c: Ctx): Tpl {
    const u = this._t.ui;
    const since = c.grow.work?.since ? new Date(c.grow.work.since) : null;
    const time = since && !isNaN(since.getTime())
      ? since.toLocaleTimeString(c.lang, { hour: "2-digit", minute: "2-digit" }) : null;
    const off = (c.grow.pots ?? []).filter((p) => p.on_scale === false).map((p) => p.name);
    const waiting = c.grow.work?.done === true;
    return html`<section class="status work wide" role="status">
      <div class="srow">
        <div class="wtext">
          <span class="pname">${u.work_running}</span>
          <span>${time ? fill(u.work_since, { time }) : u.paused}</span>
          <span>${waiting ? (off.length ? fill(u.work_wait_pots, { pots: off.join(", ") }) : u.work_wait) : u.work_end_hint}</span>
        </div>
        ${pressButton(c, "work_done", u.work_finish, undefined, waiting)}
      </div>
    </section>`;
  }

  /** The pump has to be moved: irrigation waits on every tab until it is confirmed. */
  private _flushBanner(c: Ctx): Tpl {
    const t = this._t;
    const back = flushWaiting(c) === "wait_tank";
    const a = c.state("flush_status")?.attributes ?? {};
    const mix = a.recipe?.mix;
    const n = c.grow.runoff_slots?.length ?? 1;
    const cancel = c.grow.entities.stop_flush;
    return html`<section class="status work wide" role="status">
      <div class="srow">
        <div class="wtext">
          <span class="pname">${back ? t.flush_back_title : t.flush_move_title}</span>
          ${back ? html`<span>${t.flush_states[a.result] ?? ""}</span>`
            : html`${mix ? html`<span>${t.flush_need}: ${fill(t.flush_need_value, { l: c.number(mix.volume_l, 1), n })}</span>` : nothing}
              <span>${t.flush_check}</span>`}
          <span>${t.flush_paused}</span>
        </div>
        <div class="wbtns">
          ${pressButton(c, "confirm_flush", back ? t.flush_back_done : t.flush_move_done)}
          ${!back && cancel ? html`<button class="action" @click=${() => entityCall(c, "button", "press", cancel)}>${t.flush_cancel}</button>` : nothing}
          ${c.num("runoff_bucket") !== null && c.grow.entities.bucket_emptied
            ? html`<button class="action" @click=${() => entityCall(c, "button", "press", c.grow.entities.bucket_emptied)}>${t.ui.bucket_emptied}</button>` : nothing}
        </div>
        ${!back ? html`<span class="wnote">${t.flush_cancel_hint}</span>` : nothing}
      </div>
    </section>`;
  }

  private _dayStrip(c: Ctx): Tpl {
    const u = this._t.ui;
    const now = Date.now();
    const dp = dayPhases(c.grow.history?.day, now);
    if (!dp) return nothing;
    const span = dp.off - dp.on;
    const pct = (ts: number) => Math.min(100, Math.max(0, ((ts - dp.on) / span) * 100));
    const clock = (ts: number) => new Date(ts).toLocaleTimeString(c.lang, { hour: "2-digit", minute: "2-digit" });
    const night = now >= dp.off || now < dp.on;
    const planned = c.grow.history?.day?.planned_last_shot_at;
    const plannedMs = planned ? Date.parse(planned) : NaN;
    const showPlan = !night && !isNaN(plannedMs) && plannedMs > dp.on && plannedMs < dp.off;
    return html`<div class="daystrip ${night ? "night" : ""}">
      <div class="dbar">
        ${dp.phases.map((p) => {
          const cur = !night && p.phase === dp.current;
          return html`<div class="pseg ${p.end >= dp.off ? "last" : ""} ${cur ? "cur" : ""} ${p.future && !night ? "future" : ""} ${p.end <= now || night ? "past" : ""}"
            style="left:${pct(p.start)}%;width:calc(${pct(p.end) - pct(p.start)}% - ${p.end < dp.off ? 2 : 0}px)" title=${`${p.phase}: ${u.p_desc[p.phase]}`}>
            ${pct(p.end) - pct(p.start) > 6 ? html`<span>${p.phase}</span>` : nothing}</div>`;
        })}
        ${showPlan ? html`<div class="plan" style="left:${pct(plannedMs)}%"></div>` : nothing}
        ${!night ? html`<div class="now" style="left:${pct(now)}%"><span>${u.now}</span></div>` : nothing}
      </div>
      <div class="times">
        <span>${u.lights_on} ${clock(dp.on)}</span>
        ${night ? html`<span>${u.night}</span>` : nothing}
        <span>${u.lights_off} ${clock(dp.off)}</span>
      </div>
      ${showPlan ? html`<div class="planrow"><span style="left:clamp(84px, ${pct(plannedMs)}%, calc(100% - 84px))">${fill(u.planned_last, { time: clock(plannedMs) })}</span></div>` : nothing}
    </div>`;
  }

  private _body(c: Ctx): Tpl {
    switch (this._tab) {
      case "irrigation": return irrigationTab(c);
      case "rootzone": return rootzoneTab(c);
      case "climate": return climateTab(c);
      case "nutrients": return nutrientsTab(c);
      case "log": return growLogTab(c, {
        photos: this._photos[c.grow.entry_id],
        upload: this._uploads[c.grow.entry_id],
        limit: this._photoLimit,
        open: this._photoOpen,
        show: (name) => this._showPhoto(name),
        more: () => (this._photoLimit += PHOTO_PAGE),
        add: (files) => this._addPhotos(c.grow.entry_id, files),
      });
      case "reports": return reportsTab(c, {
        reports: this._reports[c.grow.entry_id],
        date: this._reportDate,
        select: (date) => (this._reportDate = date),
      });
      case "settings": return settingsTab(c);
      default: return overviewTab(c);
    }
  }

  render(): TemplateResult {
    const t = this._t;
    if (this._error) return html`${this._toolbar(undefined)}<div class="msg">${this._error}</div>`;
    if (this._grows === null) return html`${this._toolbar(undefined)}<div class="msg">${t.loading}</div>`;
    const grow = this._grow;
    if (!grow) return html`${this._toolbar(undefined)}<div class="msg">${t.no_grow}</div>`;
    const c = new Ctx(this.hass, grow, t, this._history, this);
    return html`${this._toolbar(grow)}
      <div class="content">
        ${this._status(c)}
        ${this._body(c)}
      </div>`;
  }

  static styles = css`
    :host {
      display: block; background: var(--primary-background-color); min-height: 100vh;
      color: var(--primary-text-color); font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, inherit));
      -webkit-font-smoothing: antialiased;
      /* validated categorical order (dataviz palette), light */
      --pg-s1: #257de0; --pg-s2: #f47230; --pg-s3: #00b894; --pg-s4: #f2a600; --pg-s5: #ee7fac; --pg-s6: #6a4ce2;
      --pg-good-area: color-mix(in srgb, var(--success-color, #43a047) 16%, transparent);
      --pg-radius: var(--ha-card-border-radius, 12px);
      /* inset tiles: a light tint keeps secondary text readable in every theme */
      --pg-inset: color-mix(in srgb, var(--secondary-background-color) 35%, var(--card-background-color));
      accent-color: var(--primary-color);
    }
    :host([dark]) {
      --pg-s1: #338ced; --pg-s2: #e76624; --pg-s3: #00a888; --pg-s4: #d28e05; --pg-s5: #e24d8b; --pg-s6: #9887ef;
      --pg-good-area: color-mix(in srgb, var(--success-color, #43a047) 22%, transparent);
      --pg-region-opacity: 0.05;
    }
    ::selection { background: color-mix(in srgb, var(--primary-color) 30%, transparent); }

    /* shell */
    .toolbar { display: flex; align-items: center; height: var(--header-height, 56px); padding: 0 12px;
      background: var(--app-header-background-color, var(--primary-color));
      color: var(--app-header-text-color, var(--text-primary-color)); gap: 8px; }
    .title { font-size: 20px; flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .growname { font-size: 14px; opacity: 0.85; white-space: nowrap; }
    .growsel { font: inherit; font-size: 14px; background: transparent; color: inherit; border: 1px solid currentColor;
      border-radius: 6px; padding: 4px 8px; max-width: 45vw; }
    .growsel option { color: var(--primary-text-color); background: var(--card-background-color); }
    .tabs { display: flex; gap: 2px; padding: 0 8px; overflow-x: auto; scrollbar-width: none;
      background: var(--app-header-background-color, var(--primary-color));
      border-bottom: var(--app-header-border-bottom, 1px solid var(--divider-color)); position: sticky; top: 0; z-index: 2; }
    .tabs::-webkit-scrollbar { display: none; }
    .tabs button { all: unset; cursor: pointer; padding: 12px 12px 10px; font-size: 14px; white-space: nowrap;
      color: var(--app-header-text-color, var(--text-primary-color)); opacity: 0.72;
      border-bottom: 2px solid transparent; transition: opacity 0.15s ease-out; }
    .tabs button:hover { opacity: 1; }
    .tabs button.active { opacity: 1; border-bottom-color: currentColor; font-weight: 500; }
    .tabs button:focus-visible { outline: 2px solid currentColor; outline-offset: -4px; border-radius: 4px; }

    .content { container-type: inline-size; display: grid; gap: 12px; padding: 16px; max-width: 1360px; margin: 0 auto; box-sizing: border-box;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 440px), 1fr)); align-items: start; }
    .wide { grid-column: 1 / -1; }
    /* two stacks of cards: short cards do not leave a hole next to a tall one */
    .cols { display: grid; gap: 12px; grid-template-columns: minmax(0, 1fr); align-items: start; }
    .col { display: grid; gap: 12px; min-width: 0; }
    @container (min-width: 880px) { .cols { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    .msg { padding: 24px 16px; color: var(--secondary-text-color); }

    /* status tag */
    .status { background: var(--card-background-color); border-radius: var(--pg-radius);
      border: 1px solid var(--divider-color); box-shadow: var(--ha-card-box-shadow, none);
      padding: 14px 16px 12px; position: relative; overflow: hidden; }
    .srow { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 16px; }
    .sphase { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 12px; }
    .pname { font-size: 20px; font-weight: 500; letter-spacing: -0.01em; background: var(--phase); color: #1f1f1f;
      padding: 2px 12px 3px; border-radius: 8px; align-self: center; }
    .pweek { font-size: 15px; }
    .pday { font-size: 13px; color: var(--secondary-text-color); }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
    .chip { all: unset; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; font-size: 13px;
      padding: 4px 10px; border-radius: 14px; border: 1px solid var(--divider-color); color: var(--primary-text-color); }
    .chip:hover { background: var(--secondary-background-color); }
    .chip:focus-visible { outline: 2px solid var(--primary-color); }
    .chip .led { width: 8px; height: 8px; border-radius: 50%; background: var(--disabled-text-color, #9e9e9e); }
    .chip.on .led { background: var(--success-color, #43a047); }
    .chip.critical { background: var(--error-color, #db4437); border-color: transparent; color: #fff; }
    .chip.critical .led { background: #fff; }
    .chip.warning { background: color-mix(in srgb, var(--warning-color, #ffa000) 22%, transparent);
      border-color: color-mix(in srgb, var(--warning-color, #ffa000) 60%, transparent); }

    .daystrip { margin-top: 26px; }
    .daystrip.night { margin-top: 14px; }
    .dbar { position: relative; height: 26px; border-radius: 6px; background: var(--secondary-background-color); }
    .pseg { position: absolute; top: 0; bottom: 0; box-sizing: border-box;
      background: color-mix(in srgb, var(--primary-text-color) 9%, transparent); display: flex; align-items: center;
      justify-content: center; font-size: 12px; color: var(--secondary-text-color); overflow: hidden; }
    .pseg:first-child { border-radius: 6px 0 0 6px; }
    .pseg.last { border-radius: 0 6px 6px 0; }
    .pseg.future { background: transparent; border: 1px dashed var(--divider-color); }
    .pseg.cur { background: color-mix(in srgb, var(--primary-color) 22%, transparent); color: var(--primary-text-color); font-weight: 500; }
    .now { position: absolute; top: -4px; bottom: -4px; width: 2px; background: var(--primary-color); transform: translateX(-1px); }
    .now span { position: absolute; bottom: 100%; left: 50%; transform: translateX(-50%); font-size: 11px; color: var(--primary-color);
      font-weight: 500; margin-bottom: 1px; white-space: nowrap; }
    .plan { position: absolute; top: 0; bottom: -5px; width: 0; border-left: 1px dashed var(--primary-text-color); }
    .daystrip.night .pseg { opacity: 0.6; }
    .times { display: flex; justify-content: space-between; gap: 8px; font-size: 12px; color: var(--secondary-text-color);
      margin-top: 6px; font-variant-numeric: tabular-nums; }
    .planrow { position: relative; height: 16px; margin-top: 2px; font-size: 12px; color: var(--primary-text-color);
      font-variant-numeric: tabular-nums; }
    .planrow span { position: absolute; transform: translateX(-50%); white-space: nowrap; }

    /* cards */
    .card { background: var(--card-background-color); border-radius: var(--pg-radius);
      box-shadow: var(--ha-card-box-shadow, none); border: 1px solid var(--divider-color); padding: 16px; min-width: 0; }
    h2 { margin: 0 0 12px; font-size: 16px; font-weight: 500; line-height: 1.3; }
    h3 { margin: 18px 0 8px; font-size: 13px; font-weight: 500; color: var(--secondary-text-color); }
    .cardhead { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 12px; }
    .cardhead h2 { margin: 0; }
    .muted { color: var(--secondary-text-color); font-size: 13px; line-height: 1.45; margin: 0 0 8px; }
    .empty { color: var(--secondary-text-color); font-size: 13px; line-height: 1.45; margin: 4px 0; padding: 12px;
      border: 1px dashed var(--divider-color); border-radius: 8px; }
    .note { color: var(--secondary-text-color); font-size: 13px; margin: 0 4px; }
    .small { font-size: 12px; }

    /* to do */
    .todo h2 { display: flex; align-items: center; gap: 8px; }
    .count { font-size: 12px; font-weight: 500; min-width: 20px; height: 20px; border-radius: 10px; padding: 0 6px;
      box-sizing: border-box; display: inline-flex; align-items: center; justify-content: center;
      background: var(--primary-color); color: var(--text-primary-color, #fff); }
    .todo ul { list-style: none; margin: 0; padding: 0; }
    .todo li { display: grid; grid-template-columns: 10px 1fr auto; gap: 4px 12px; align-items: center; padding: 10px 0;
      border-top: 1px solid var(--divider-color); }
    .todo li:first-child { border-top: none; padding-top: 2px; }
    .sev { width: 10px; height: 10px; border-radius: 50%; background: var(--info-color, #039be5); align-self: start; margin-top: 5px; }
    .sev.warning { background: var(--warning-color, #ffa000); }
    .sev.critical { background: var(--error-color, #db4437); box-shadow: 0 0 0 3px color-mix(in srgb, var(--error-color, #db4437) 25%, transparent); }
    .sev.ok { background: var(--success-color, #43a047); align-self: center; margin: 0; }
    .ttl { font-size: 15px; font-weight: 500; }
    .why { font-size: 13px; color: var(--secondary-text-color); line-height: 1.4; margin-top: 2px; }
    .do { display: flex; flex-wrap: wrap; gap: 6px; justify-content: flex-end; }
    .todo.calm { grid-column: 1 / -1; display: flex; align-items: center; gap: 10px; font-size: 14px;
      color: var(--secondary-text-color); padding: 2px 4px; }
    @media (max-width: 560px) {
      .todo li { grid-template-columns: 10px 1fr; }
      .do { grid-column: 2; justify-content: flex-start; }
    }

    /* overview: to do beside the readings on wide screens */
    .ov { display: grid; gap: 12px; grid-template-columns: minmax(0, 1fr); }
    .ov .todo ul { display: block; }
    @container (min-width: 880px) {
      .ov:not(.calm) { grid-template-columns: minmax(300px, 1fr) minmax(0, 2fr); }
      .ov .ov-read { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    }

    /* readings: the care scale */
    .readings, .tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 168px), 1fr)); gap: 8px; }
    .readings.wide { gap: 12px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 168px), 1fr)); }
    .card .readings, .card .tiles { margin-bottom: 4px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 140px), 1fr)); }
    @container (min-width: 880px) {
      .card .readings.three { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .readings.wide.four { grid-template-columns: repeat(4, minmax(0, 1fr)); }
    }
    @container (max-width: 520px) {
      /* two per row: an odd last tile takes the full row */
      .readings > :last-child:nth-child(odd) { grid-column: 1 / -1; }
    }
    .reading, .tile { all: unset; box-sizing: border-box; display: flex; flex-direction: column; gap: 6px; min-width: 0;
      padding: 12px 14px; border-radius: var(--pg-radius); background: var(--card-background-color);
      border: 1px solid var(--divider-color); cursor: pointer; transition: border-color 0.15s ease-out; }
    /* some themes give the inset surface (almost) the card colour: keep an outline */
    .card .reading, .card .tile { background: var(--pg-inset);
      border-color: color-mix(in srgb, var(--divider-color) 70%, transparent); }
    .reading:hover { border-color: var(--secondary-text-color); }
    .reading:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    .tile.static { cursor: default; }
    .rhead { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 2px 8px; }
    .rlabel, .tlabel { font-size: 12px; color: var(--secondary-text-color); line-height: 1.3; }
    .rstate { font-size: 12px; color: var(--secondary-text-color); white-space: nowrap; display: inline-flex; align-items: center; gap: 5px; }
    .rstate::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: var(--success-color, #43a047); }
    .reading.neutral .rstate::before { background: var(--disabled-text-color, #9e9e9e); }
    .reading.off .rstate, .reading.warning .rstate { color: var(--primary-text-color); font-weight: 500; }
    .reading.off .rstate::before, .reading.warning .rstate::before { background: var(--warning-color, #ffa000); }
    .reading.critical .rstate::before { background: var(--error-color, #db4437); }
    .reading.critical { border-color: var(--error-color, #db4437); }
    .rval, .tval { font-size: 24px; line-height: 1.15; font-variant-numeric: tabular-nums; letter-spacing: -0.01em;
      overflow-wrap: anywhere; }
    .rval.txt { font-size: 17px; line-height: 1.3; }
    .rval small, .tval small { font-size: 13px; color: var(--secondary-text-color); margin-left: 4px; letter-spacing: 0; }
    .tval.small { font-size: 16px; }
    .rsub, .tsub { font-size: 12px; color: var(--secondary-text-color); line-height: 1.35; }
    .scale { position: relative; height: 6px; border-radius: 3px; margin: 4px 0 2px;
      background: color-mix(in srgb, var(--primary-text-color) 10%, transparent); }
    .scale.meter .fillbar { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 3px; background: var(--pg-s1); }
    .reading.warning .fillbar { background: var(--warning-color, #ffa000); }
    .reading.critical .fillbar { background: var(--error-color, #db4437); }
    .scale .zone { position: absolute; top: 0; bottom: 0; border-radius: 3px;
      background: color-mix(in srgb, var(--success-color, #43a047) 45%, transparent); }
    .scale .mark { position: absolute; top: -4px; width: 4px; height: 14px; border-radius: 2px; transform: translateX(-50%);
      background: var(--primary-text-color); box-shadow: 0 0 0 2px var(--card-background-color); }
    .card .scale .mark { box-shadow: 0 0 0 2px var(--pg-inset); }
    .reading.ok .mark { background: var(--success-color, #43a047); }
    .reading.off .mark, .reading.warning .mark { background: var(--warning-color, #ffa000); }
    .reading.critical .mark { background: var(--error-color, #db4437); }
    .reading.missing { border-style: dashed; background: transparent; }
    .card .reading.missing { border-color: var(--divider-color); }
    .rmiss { font-size: 14px; line-height: 1.35; color: var(--primary-text-color); }

    /* daily report */
    .daynav { display: flex; align-items: center; gap: 8px; font-size: 14px; font-variant-numeric: tabular-nums; }
    .daynav button.action { min-width: 44px; min-height: 44px; padding: 0; font-size: 20px; line-height: 1; }
    .rsections { display: grid; gap: 0 32px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr));
      align-items: start; }
    .rsections > section { min-width: 0; }
    .rsections > .wide { grid-column: 1 / -1; }
    .rsections .list .grow { min-width: 0; overflow-wrap: anywhere; }
    .rsections .list li > span:not(.grow) { font-variant-numeric: tabular-nums; }
    .rsections .sev { flex: none; align-self: center; margin: 0; }
    .scroll { overflow-x: auto; }

    /* controls */
    .switches { display: grid; gap: 0; margin: -4px 0 12px; }
    .row { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid var(--divider-color); }
    .row > span:first-child { flex: 1; }
    .row small { display: block; font-size: 12px; color: var(--secondary-text-color); line-height: 1.35; margin-top: 1px; }
    .badge { font-size: 12px; padding: 2px 8px; border-radius: 10px; background: var(--secondary-background-color); }
    .badge.critical { background: var(--error-color, #db4437); color: #fff; }
    .potsel { display: inline-flex; border: 1px solid var(--divider-color); border-radius: 8px; overflow: hidden; }
    .potsel button { all: unset; cursor: pointer; padding: 6px 12px; font-size: 13px; color: var(--secondary-text-color); }
    .potsel button + button { border-left: 1px solid var(--divider-color); }
    .potsel button.on { background: color-mix(in srgb, var(--primary-color) 16%, transparent); color: var(--primary-text-color); font-weight: 500; }
    .potsel button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -2px; }
    .tbl { width: 100%; border-collapse: collapse; font-size: 13px; margin-top: 12px; font-variant-numeric: tabular-nums; }
    .tbl th { text-align: left; font-weight: 500; color: var(--secondary-text-color); padding: 6px 8px 6px 0; }
    .tbl td { padding: 8px 8px 8px 0; border-top: 1px solid var(--divider-color); vertical-align: top; }
    .tbl:first-child, h2 + .tbl { margin-top: 0; }
    .tbl small { display: block; font-size: 11px; color: var(--secondary-text-color); }
    .tbl td:first-child { white-space: nowrap; }
    .tbl .off { font-weight: 500; }
    .tbl .off small { color: var(--primary-text-color); font-weight: 400; }
    .tbl .off small::before { content: ""; display: inline-block; width: 6px; height: 6px; border-radius: 50%;
      background: var(--warning-color, #ffa000); margin-right: 4px; vertical-align: 1px; }
    .tbl + .muted { margin: 10px 0 0; }
    form .tbl { grid-column: 1 / -1; }
    .tbl.inputs td { padding: 4px 8px 4px 0; border-top: none; vertical-align: middle; }
    .tbl.inputs td:last-child { padding-right: 0; }
    .tbl.inputs input { min-width: 0; }
    .tbl.inputs { table-layout: fixed; }
    .tbl.inputs th:first-child { width: 72px; }
    .tbl.inputs td:first-child { overflow: hidden; text-overflow: ellipsis; }
    form.runoff + .muted { margin: 12px 0 0; }

    form { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 10px; align-items: end; }
    label { display: flex; flex-direction: column; gap: 4px; font-size: 12px; color: var(--secondary-text-color); }
    label.wide { grid-column: 1 / -1; }
    label.check { flex-direction: row; align-items: center; gap: 8px; font-size: 14px; color: var(--primary-text-color); }
    label.check input { width: 18px; height: 18px; margin: 0; }
    input, textarea { font: inherit; font-size: 15px; color: var(--primary-text-color);
      background: var(--secondary-background-color); border: 1px solid var(--divider-color);
      border-radius: 8px; padding: 8px 10px; box-sizing: border-box; width: 100%; }
    input:not([type=checkbox]), select.input { height: 40px; }
    input:focus, textarea:focus, select.input:focus { outline: 2px solid var(--primary-color); outline-offset: -1px; border-color: transparent; }
    input:user-invalid { border-color: var(--error-color, #db4437); }
    .card .tiles.two { grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: 12px; }
    .readings + .empty { margin-top: 12px; }
    form button { font: inherit; cursor: pointer; height: 40px; padding: 0 18px; border: none; border-radius: 8px;
      background: var(--primary-color); color: var(--text-primary-color, #fff); justify-self: start; font-weight: 500; }
    form button:disabled { opacity: 0.5; cursor: default; }
    form.tankform { align-items: start; }
    form.tankform button { grid-column: 1 / -1; }
    .bars { display: flex; flex-direction: column; gap: 6px; }
    .bars .bar { all: unset; cursor: pointer; display: grid; grid-template-columns: minmax(80px, 30%) 1fr auto;
      gap: 8px; align-items: center; font-size: 13px; }
    .bname { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .btrack { height: 8px; border-radius: 4px; background: var(--secondary-background-color); overflow: hidden; }
    .btrack span { display: block; height: 100%; background: var(--pg-s4); }
    .bval { font-variant-numeric: tabular-nums; }
    .list { list-style: none; margin: 0; padding: 0; font-size: 13px; }
    .list li { display: flex; gap: 10px; align-items: center; padding: 6px 0; border-bottom: 1px solid var(--divider-color); }
    .list li:last-child { border-bottom: none; }
    .list .grow { flex: 1; }
    .swatch { width: 10px; height: 10px; border-radius: 2px; }
    .timeline { display: flex; height: 14px; border-radius: 7px; overflow: hidden; margin-bottom: 8px; gap: 2px; }
    .timeline .seg { min-width: 2px; }
    .diary { display: grid; gap: 20px 32px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 380px), 1fr)); }
    .entry { display: flex; gap: 12px; font-size: 14px; line-height: 1.45; }
    .entry .ev { display: grid; grid-template-columns: 38px 1fr; font-size: 13px; font-variant-numeric: tabular-nums; }
    .entry .ev span:first-child { color: var(--secondary-text-color); }
    .ethumbs { display: flex; flex-wrap: wrap; gap: 8px; margin: 6px 0; }
    .ethumbs .thumb { width: 72px; flex: none; }
    .edate { font-weight: 500; }

    /* grow log photos */
    .upload { margin-top: 12px; display: flex; flex-wrap: wrap; gap: 0 8px; }
    .upstate { flex: 1 0 100%; }
    @media not all and (any-pointer: coarse) { .upload .camera { display: none; } }
    .vh, input.filein { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden;
      clip-path: inset(50%); white-space: nowrap; border: 0; opacity: 0; }
    label.filebtn { display: inline-flex; flex-direction: row; align-items: center; justify-content: center; box-sizing: border-box;
      min-height: 44px; padding: 8px 18px; border-radius: 8px; border: 1px solid var(--divider-color); cursor: pointer;
      font-size: 14px; font-weight: 500; color: var(--primary-color); }
    label.filebtn:hover { background: color-mix(in srgb, var(--primary-color) 8%, transparent); }
    input.filein:focus-visible + label.filebtn { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    input.filein:disabled + label.filebtn { opacity: 0.5; cursor: default; background: none; }
    .photonote { margin: 0 0 12px; }
    .photos { display: grid; gap: 8px; grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); }
    @container (min-width: 600px) { .photos { grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); } }
    .thumb { all: unset; cursor: pointer; display: flex; flex-direction: column; min-width: 0; border-radius: 8px;
      font-size: 12px; line-height: 1.35; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
    .thumb img { display: block; width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 8px;
      background: var(--secondary-background-color); }
    .thumb img + span { margin-top: 4px; }
    .thumb:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    dialog.lightbox { box-sizing: border-box; width: min(96vw, 960px); max-width: none; max-height: 94vh; padding: 0;
      border: 1px solid var(--divider-color); border-radius: var(--pg-radius);
      background: var(--card-background-color); color: var(--primary-text-color); }
    dialog.lightbox::backdrop { background: rgba(0, 0, 0, 0.75); }
    .lbox { padding: 16px; font-size: 14px; line-height: 1.45; }
    .lbox img { display: block; width: 100%; max-height: 64vh; object-fit: contain; margin-bottom: 8px; }
    .lbox .actions { margin-bottom: 0; }
    .lbox .actions button.action { min-height: 44px; }
    .lbox .cardhead button.action { min-height: 44px; }
    .lbox a { color: var(--primary-color); margin-left: auto; padding: 12px 0; }
    .fields { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 150px), 1fr)); gap: 0 12px; }
    /* label, input and hint share their rows across the grid: inputs line up under long labels */
    .field { display: grid; grid-row: span 3; grid-template-rows: subgrid; gap: 4px; margin-bottom: 10px; }
    .field label { display: contents; }
    .field .ftext { font-size: 12px; color: var(--secondary-text-color); align-self: end; line-height: 1.3; }
    .field.solo { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; }
    .field.solo label { display: flex; width: 100%; }
    .hint { font-size: 12px; color: var(--secondary-text-color); line-height: 1.35; }
    .actions.isolated { margin-top: 20px; padding-top: 12px; border-top: 1px solid var(--divider-color); }
    .actions { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin: 8px 0; }
    /* actions are filled like the submit buttons, links to another tab stay outlined */
    button.action { font: inherit; font-size: 14px; cursor: pointer; min-height: 40px; padding: 8px 18px; border-radius: 8px;
      border: 1px solid var(--divider-color); background: var(--card-background-color);
      color: var(--primary-color); font-weight: 500; }
    button.action.primary { border-color: transparent; background: var(--primary-color); color: var(--text-primary-color, #fff); }
    button.action.primary:hover:not(:disabled) { background: color-mix(in srgb, var(--primary-color) 88%, var(--primary-text-color)); }
    /* darker than the theme's red: white text needs the contrast */
    .status.work { --work: color-mix(in srgb, var(--error-color, #db4437) 68%, #000);
      background: var(--work); border-color: var(--work); color: #fff; }
    .status.work .wtext { display: grid; gap: 2px; flex: 1 1 260px; font-size: 14px; line-height: 1.4; }
    .status.work .pname { background: none; color: inherit; padding: 0; }
    .status.work button.action.primary, .status.work button.action.primary:hover:not(:disabled) {
      background: #fff; color: #8f1d12; min-height: 52px; padding: 10px 32px; font-size: 17px; }
    .status.work .wbtns { display: flex; flex-wrap: wrap; gap: 8px; }
    .status.work .wnote { flex: 1 1 100%; font-size: 13px; }
    .status.work button.action:not(.primary), .status.work button.action:not(.primary):hover {
      background: transparent; color: #fff; border-color: #fff; min-height: 52px; }
    .steps { list-style: none; counter-reset: step; margin: 12px 0 0; padding: 0; display: grid; gap: 16px; }
    .steps li { counter-increment: step; display: grid; grid-template-columns: 28px 1fr; gap: 4px 10px; }
    .steps li::before { content: counter(step); width: 24px; height: 24px; border-radius: 50%; box-sizing: border-box;
      display: grid; place-items: center; font-size: 13px; font-weight: 500; border: 1px solid var(--divider-color); }
    .steps li.done::before { background: var(--success-color, #43a047); border-color: transparent; color: var(--card-background-color); }
    .steps li > * { grid-column: 2; }
    .steps li > .stitle { font-size: 14px; font-weight: 500; align-self: center; }
    .steps .state { font-size: 13px; font-variant-numeric: tabular-nums; }
    .steps p, .steps .actions { margin: 0; }
    .potsel.cal { display: flex; }
    .potsel.cal button { flex: 1; min-width: 0; }
    .potsel.cal small { display: block; font-size: 11px; font-weight: 400; color: var(--secondary-text-color); }
    .inline { display: flex; flex-wrap: wrap; gap: 8px 16px; align-items: center; }
    .inline .field { display: flex; flex-direction: column; margin: 0; flex: 0 1 150px; }
    .inline .hint { display: none; }
    .inline .ftext { align-self: flex-start; }
    details > summary { cursor: pointer; font-size: 14px; font-weight: 500; padding: 8px 0; }
    details > summary:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    /* per-plant table: one block per plant instead of six squeezed columns */
    @container (max-width: 560px) {
      .tbl.pots thead { display: none; }
      .tbl.pots, .tbl.pots tbody { display: block; }
      .tbl.pots tr { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px 12px; padding: 10px 0;
        border-top: 1px solid var(--divider-color); }
      .tbl.pots td { border: none; padding: 0; }
      .tbl.pots td:first-child { grid-column: 1 / -1; font-weight: 500; }
      .tbl.pots td[data-label]::before { content: attr(data-label); display: block; font-size: 11px; color: var(--secondary-text-color); }
    }
    button.action:not(.primary):hover { background: color-mix(in srgb, var(--primary-color) 8%, transparent); }
    button.action:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    button.action:disabled { opacity: 0.5; cursor: default; }
    select.input { font: inherit; font-size: 15px; color: var(--primary-text-color);
      background: var(--secondary-background-color); border: 1px solid var(--divider-color);
      border-radius: 8px; padding: 8px; box-sizing: border-box; width: 100%; }
    .kv { display: grid; grid-template-columns: fit-content(45%) 1fr; gap: 4px 12px; font-size: 13px; margin: 6px 0; }
    .kv span { color: var(--secondary-text-color); }
    .kv b { font-weight: 500; font-variant-numeric: tabular-nums; }
    .alert { padding: 8px 12px; border-radius: 8px; margin-top: 6px; font-size: 14px;
      background: color-mix(in srgb, var(--info-color, #039be5) 12%, transparent); }
    .alert.warning { background: color-mix(in srgb, var(--warning-color, #ffa000) 16%, transparent); }
    .alert.critical { background: color-mix(in srgb, var(--error-color, #db4437) 14%, transparent); }
  `;
}

if (!customElements.get("precision-grow-panel")) {
  customElements.define("precision-grow-panel", PrecisionGrowPanel);
}
