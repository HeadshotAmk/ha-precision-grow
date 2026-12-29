// Minimal subset of the Home Assistant frontend types used by the panel.

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
  last_changed: string;
  last_updated: string;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  language: string;
  locale?: { language: string };
  themes?: { darkMode?: boolean };
  callWS<T>(msg: Record<string, unknown>): Promise<T>;
  callService(
    domain: string,
    service: string,
    data?: Record<string, unknown>,
  ): Promise<unknown>;
  fetchWithAuth(path: string, init?: Record<string, any>): Promise<Response>;
}

export interface Photo {
  name: string;
  date: string;
  ts: string | null;
  day: number | null;
  comment: string;
  /** Signed relative URLs, valid for 12 hours. */
  thumb: string;
  full: string;
}

export interface PhotosResponse {
  /** Newest first. */
  photos: Photo[];
  /** away: network storage not reachable; pending: photos kept locally until it is back. */
  storage: { path: string; away: boolean; pending: number };
}

export interface Grow {
  entry_id: string;
  title: string;
  phase: string;
  targets: Record<string, number | [number, number]>;
  dli_target: [number | null, number | null];
  dli_projected?: number | null;
  co2_enriched?: boolean;
  brightness_target: number | null;
  entities: Record<string, string>;
  start_date?: string | null;
  phase_timeline?: { phase: string; date: string }[];
  sources?: Record<string, string>;
  power_mapped?: boolean;
  calibration?: Record<string, number | null>;
  saturation_weight?: number | null;
  /** Running plant work, null when there is none. */
  work?: { since: string | null; done: boolean | null } | null;
  /** Guided repotting, null when there is none. ``missing``: names of pots with a scale, not full yet. */
  repot?: { since: string; size: boolean; pots: RepotPot[]; missing: string[] } | null;
  /** Dryback (%) at which the emergency shot comes. */
  emergency_dryback?: number | null;
  /** Safety limits set by hand; the others are derived. */
  safety_overrides?: string[];
  pots?: PotInfo[];
  runoff_slots?: { index: number; name: string }[];
  history?: GrowHistory;
  dryback_rates?: Record<string, number | null>;
}

export interface RepotPot {
  /** Old substrate (g) that moves along. */
  coco: number;
  perlite: number;
  empty: boolean;
  substrate: boolean;
  full: boolean;
}

export interface PotInfo {
  index: number;
  name: string;
  weight: number | null;
  dryback_pct: number | null;
  runoff_today_pct: number | null;
  field_capacity: number | null;
  dry_weight: number | null;
  saturation_weight: number | null;
  calibrated: boolean;
  fc_measured?: boolean;
  /** Change on the scale since the pot was full, already taken off ``weight``. */
  plant_g?: number | null;
  /** Reading of the scale, plant included. */
  raw_weight?: number | null;
  empty_g?: number | null;
  coco_g?: number | null;
  perlite_g?: number | null;
  /** Substrate used for the dry weight (own values or the one for all pots). */
  substrate_g?: number | null;
  on_scale?: boolean;
  full_today?: boolean;
}

export interface Shot { ts: string; ml: number; kind: string; phase: string | null; drain_ml: number | null }

export interface RunoffLog {
  ts: string; pot: number; pot_name: string; runoff_ec: number; runoff_ph: number;
  input_ec: number | null; input_ph: number | null; ec_ratio: number | null; ph_delta: number | null;
  fresh: boolean; volume_ml: number | null;
}

export interface DayInfo {
  key: string | null;
  phase: string | null;
  first_shot_at: string | null;
  last_shot_at: string | null;
  planned_last_shot_at: string | null;
  p3_dryback: number | null;
  phase_times: Record<string, string> | null;
  lights_on: string | null;
  lights_off: string | null;
}

export interface GrowHistory {
  shots: Shot[];
  nights: { date: string; dryback: number | null }[];
  runoff_days: { date: string; pct: number | null; pots: (number | null)[] }[];
  runoff_log: RunoffLog[];
  tank_log: { ts: string; volume_l: number; ec: number; ph: number | null }[];
  rates: Record<string, number[]>;
  day: DayInfo;
  pot_targets: { w_peak: number | null; w_peak_target: number | null }[];
}

/** Compressed history state (minimal_response): s = state, lu = last_updated (s). */
export interface HistoryPoint {
  s: string;
  lu: number;
}

export type History = Record<string, HistoryPoint[]>;

/** Diary / log event; ``key`` and ``params`` allow a translated text. */
export interface LogEvent { ts?: string; type?: string; text: string; key?: string; params?: Record<string, any> }

// Daily report (reports.py, build_report). null = not measured.

export interface ReportStats { min: number; avg: number; max: number }

export interface ReportClimate {
  day: ReportStats | null;
  night: ReportStats | null;
  band: [number, number] | null;
  in_range_pct: number | null;
}

export interface ReportIrrigation {
  shots: number | null;
  kinds: Record<string, number>;
  ml_per_plant: number | null;
  total_l: number | null;
  runoff_pct: number | null;
  runoff_target: [number, number] | null;
}

export interface ReportRunoff {
  ts: string;
  pot: number | null;
  pot_name: string | null;
  runoff_ec: number | null;
  runoff_ph: number | null;
  input_ec: number | null;
  input_ph: number | null;
}

export interface ReportRoot {
  night_dryback: number | null;
  dryback_target: [number, number] | null;
  pore_ec: number | null;
  runoff: ReportRunoff[];
}

export interface ReportPot { name: string; runoff_pct: number | null; dryback_pct: number | null }

export interface ReportFill { ts: string; volume_l: number | null; ec: number | null; ph: number | null }

export interface ReportAlert {
  first: string;
  minutes: number;
  severity: "warning" | "critical";
  key: string | null;
  message: string;
  params: Record<string, any> | null;
}

export interface DailyReport {
  /** Date of the lights-on (YYYY-MM-DD). */
  date: string;
  start: string;
  end: string;
  gap_min: number;
  partial: boolean;
  phase: string | null;
  day_total: number | null;
  flower_day: number | null;
  irrigation: ReportIrrigation;
  root: ReportRoot;
  pots: ReportPot[];
  climate: Record<"temp" | "humidity" | "vpd", ReportClimate | null>;
  light: { dli: number | null; target: [number, number] | null };
  tank: { fills: ReportFill[]; left_l: number | null };
  energy: { kwh: number | null; eur: number | null };
  alerts: ReportAlert[];
  events: LogEvent[];
  /** The HTML file has been written. */
  saved: boolean;
}
