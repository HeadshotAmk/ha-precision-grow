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
