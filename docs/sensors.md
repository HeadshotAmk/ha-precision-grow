# Entity reference

All entities are grouped under one device per grow. Object IDs are derived from the
device name + entity name (examples below use the `grow1` prefix).

## Sensors

### Climate (passed through)
| Entity | Unit | Notes |
|---|---|---|
| `temperature` | °C | from the mapped temperature sensor |
| `humidity` | % | from the mapped humidity sensor |
| `co2` | ppm | from the mapped CO₂ sensor |
| `ppfd` | µmol/m²/s | resolved: PAR sensor → brightness estimate → manual (`source` attribute) |
| `brightness_pct` | % | light brightness; `target` attribute = recommended per phase |

### Climate (calculated)
| Entity | Unit | Notes |
|---|---|---|
| `vpd` | kPa | room VPD |
| `lvpd` | kPa | leaf VPD (leaf = air − offset) |
| `vpd_status` | enum | optimal / high / low (air VPD vs phase target; leaf VPD is informational) |
| `dli` | mol/m²/d | light collected since lights-on, kept overnight; attributes: `target_min`, `target_max`, `percent_of_target`, `projected` (whole day at the average pace so far) |
| `dli_status` | enum | optimal / high / low, judged on `projected` once a quarter of the light period is measured |
| `co2_status` | enum | optimal / high / low; `low` only with a mapped CO₂ valve and lights on (the band is an enrichment target) |
| `climate_status` | enum | climate automation: off / ok / heating / cooling / venting / dehumidifying / humidifying / night_cooling (warm at night, passive drop, no alert) / too_warm_no_cooling / too_cold_no_heater / too_humid_no_device / too_dry_no_device / humidifier_tank_empty / water_less / sensor_error. Attributes: `advice` (what it would do while off), `targets` (active and day/night bands, heater target and boost), `devices` (per device: state, desired, reason), `problems`, `water_less` |
| `climate_temp_target` | °C | heater target now (band centre, + up to 2 °C on low VPD); attributes day/night bands, `night_drop` |
| `climate_rh_target` | % | centre of the active RH band; attributes day/night bands |

### Substrate / irrigation
| Entity | Unit | Notes |
|---|---|---|
| `dryback_pct` | % | relative: (W_peak − W) / (W_peak − W_dry), W_peak = weight after the last shot (needs FC + dry weight; else vs daily peak/trough) |
| `dryback_status` | enum | the P3 band judges only the night dryback (measured right before the first shot): optimal / high (too dry) / low (too wet). Without a night value of the last or current light day: `day` (lights on) or `waiting` (night); the live day dryback never raises an alert |
| `dryback_rate` | %/h | from the weight or VWC series, 10 min samples, runoff after a shot excluded |
| `transpiration_rate` | g/h | smoothed weight loss per pot, 10 min samples, runoff after a shot excluded |
| `weight` | g | pot and water: load cell minus `plant_weight` (unknown while the pot is off the scale) |
| `runoff_bucket` | % | estimated level of the runoff bucket (attribute `liters`) |
| `plant_weight` | g | change of the plant in pot 1 since the pot was full (growth minus cuts; negative when a net carries the plant), all pots in the attribute `pots` |
| `p_phase` | enum | P0 lights-on until first shot · P1 ramp · P2 hold · P3 last shot until lights-on (state machine; time-based fallback without calibration) |
| `shot_volume` | mL | next planned shot (P1 = 3 % of the substrate, P2 = measured dryback, 1–6 %) |
| `steering_mode` | enum | vegetative / generative / mixed (finish: EC vegetative, dryback generative) |
| `steering_status` | enum | ok · wilting · substrate_wet · first_dryback · saturated · needs_calibration · inactive_phase · no_weight · peak_missed (P1 ended, pot still below field capacity) · flush_pump · pot_off (paused, a pot is not on its scale) · plant_work · repot (paused while repotting) · backup (no scale, yesterday's shots at 70 %) · shot_missing · drain_blocked |
| `dryback_target_min` / `_max` | % | P3 dryback band of the steering phase (veg: 50 % until the first dryback after potting, then 25–40 %) |
| `p3_dryback` | % | night dryback measured right before the first shot |
| `runoff_today_pct` | % | runoff today in % of the substrate volume (target: vegetative 8–16, generative 1–7) |
| `next_shot` | timestamp | next planned shot |
| `last_shot_planned` | timestamp | planned last shot, from the measured dryback rates |
| `flow_learned` | mL/min | flow per pot in use (learned from shots after 3 samples, else the setting) |
| `pot{n}_weight` / `pot{n}_dryback` / `pot{n}_runoff_today` | g / % / % | per pot, only with more than one pot; the weight sensor holds the pot calibration as attributes |

Runoff bucket alert keys: `bucket_high` (from 75 %), `bucket_critical` (from 85 %), `bucket_full`
(from 95 % or the full sensor; also a lock reason, emergency and backup shots still run). Each level
pushes once.

### Root zone (from the tank and runoff logs)
| Entity | Unit | Notes |
|---|---|---|
| `substrate_ec_estimate` | mS/cm | runoff EC of the last log, median pot (lower bound); attrs: `aged`, `trend` (rising/falling/stable from the daily runoff), `athena_reference_band` (reference only), per-pot details |
| `ec_ratio` | — | runoff EC / feed EC (median pot); attrs: `target_band` (ratio), `target_offset` (feed + 0.2 to + 1.0 mS/cm), `delta` (runoff − feed), feed EC |
| `ec_ratio_status` | enum | optimal / high / low |
| `runoff_ph_delta` | — | runoff pH − feed pH, median pot; attr `worst_pot_delta` |
| `runoff_ph_status` | enum | ok / too_wet (any pot below 0) |
| `days_without_runoff` | d | completed days in a row with runoff < 0.5 % (alert from 2) |
| `steering_bias` | enum | vegetative / generative / neutral; attrs: `level` (−2…+2), `reason`, `climate_ok`, `p2_trigger_pct`, `p2_shot_factor`, `dryback_raised` |
| `rootzone_recommendation` | enum | ok · log_runoff · log_fresh_runoff · no_runoff · root_zone_wet · feed_ec_lower · feed_ec_higher · feed_ph_lower · feed_ph_higher · flush; attrs `text`, `all` |
| `feed_ec` | mS/cm | EC of the last tank fill; attrs: last fill, last 10 fills |

### Nutrient calculator and flush
| Entity | Unit | Notes |
|---|---|---|
| `mix_micro_ml` / `mix_bloom_ml` / `mix_calmag_ml` | mL | doses for the refill volume; attrs `volume_l`, `stage`, `dose_pct`, `recipe_ml_per_l`, `order`, `warnings`, `notes` |
| `mix_expected_ec` | mS/cm | tap EC + product EC (estimate) |
| `mix_target_ec` | mS/cm | target for the next refill; attr `reason` (hold · raise · lower · wait_second_log · recipe · final_flush) |
| `nutrient_stage` | enum | veg · bloom · final_flush; attrs `dose_pct`, `days_to_final_flush` |
| `ec_per_ml_learned` | mS/cm per mL/L | learned from tank fills with doses (default 0.40); attr `samples` |
| `flush_status` | enum | idle · wait_pump · running · wait_tank · cancelled · complete · stopped · lights_off · locked · max_shots; attrs runoff per pot, shots, flush recipe, `check` (follow-up after a flush, else empty: step, runoff, given, tank and target EC) |

### Reservoir
| Entity | Unit | Notes |
|---|---|---|
| `reservoir_pct` | % | from ultrasonic (JSN-SR04T) distance via 2-point calibration |
| `reservoir_liters` | L | `reservoir_pct × tank volume` |
| `reservoir_status` | enum | ok / low / critical (below 10 %, until refilled to 15 %) |

### Nutrients (live)
| Entity | Unit | Notes |
|---|---|---|
| `ec` | mS/cm | inline EC (optional) |
| `ph` | — | inline pH (optional) |
| `water_temp` | °C | hydro water temperature (optional) |
| `nutrient_recommendation` | enum | increase_ec / keep_ec / reduce_ec / flush / check_roots; attrs hold the last runoff |

### Growth & light
| Entity | Unit | Notes |
|---|---|---|
| `phase` | enum | seedling / clone / veg / stretch / bulk / ripen / drying |
| `day_total` | d | days since start |
| `day_in_phase` / `week_in_phase` | d / # | since last phase change |
| `flower_day` | d | since entering stretch |
| `next_training_event` | enum | lollipopping / defoliation_1 / defoliation_2 / flush / harvest_check (attr `in_days`) |
| `light_elapsed_pct` | % | photoperiod progress; attrs: `light_on`, `lights_on_time`, `lights_off_time`, `light_elapsed_min`, `light_remaining_min` |
| `light_remaining` | min | until lights-off (or next on) |

### Energy & management
| Entity | Unit | Notes |
|---|---|---|
| `energy_total_kwh` | kWh | sum of mapped power sensors; attr `energy_by_device` |
| `energy_cost_eur` | € | total |
| `energy_today_kwh` | kWh | since midnight |
| `energy_today_cost_eur` | € | since midnight |
| `daily_cost_eur` | € | average per day |
| `cost_per_gram` | €/g | after harvest |
| `test_status` | enum | pass / warning / fail / running; attrs hold full results |
| `comparison` | text | "A vs B"; attrs hold rows + both summaries |
| `diary_count` | entries | attr `entries` = diary list (date, snapshot, comment, events) |

## Binary sensors
| Entity | Notes |
|---|---|
| `flower_switch_due` | on when a regular plant reached veg time and awaits the 12/12 confirm ("12/12 switch possible", one push per due date) |
| `flush_recommended` | on when the last 2 runoff logs call for a flush; attrs `reason`, `recipe` |

## Select
| Entity | Notes |
|---|---|
| `phase` | set the growth phase; in flower the phase follows the flower day, a manual pick holds until the next phase boundary |
| `compare_a` / `compare_b` | pick grows for the A/B comparison |

## Numbers
Settings: `photoperiod`, `flower_photoperiod`, `leaf_offset`, `power_price`,
`container_size`, `tank_volume`, `flower_postpone_days`,
`ppfd_at_full`, `ppfd_ref_distance`, `light_distance`, `ppfd_manual`.
Nutrients: `tap_water_ec`, `tap_hardness_dh` (0 = unknown), `final_flush_days` (0 = off),
`flush_volume_ml` (flush solution per pot and flush, default a third of the substrate; the recipe adds 1 L reserve).
Safety: `max_shot_seconds` and `max_daily_runtime_min` (empty = derived from pot size and
flow) (a shot never runs longer than 290 s, also with 0: smart plugs often cut off at 300 s), `max_shots_per_day`, `max_saturation_pct` (vs full saturation), `dripper_flow_ml_min`
(default until the flow is learned).
Climate automation: `night_temp_drop` (°C, −1 = phase default: 0 until stretch, 6 in bulk and
ripen), `exhaust_on_min` / `exhaust_period_min` (minimum air exchange, default 5 of 30 min,
0 = off), `dehumidifier_min_run_min` / `dehumidifier_min_pause_min` (5/5),
`humidifier_lockout_min` (15, humidifier lock after the dehumidifier), `humidifier_fan_run_on_min` (5).

## Switches
`irrigation_enabled` (kill switch), `auto_full` (*Full pot detection*, default on), `auto_irrigation` (*Automatic irrigation*, default off,
kept across restarts: the integration drives the pump), `climate_automation` (*Climate
automation*, default off, kept across restarts: the integration drives heater, cooler,
humidifier, dehumidifier, exhaust and humidifier fan; do not run the `vpd_climate_control`
blueprint at the same time), `light_automation` (*Light automation*, default off, kept across
restarts: the integration keeps the mapped light on the light period, also after a power cut or
restart; dark while drying; do not use the light switch of the `phase_scheduler` blueprint at the
same time). A device mapped as *Circulation / carbon filter* needs no switch: it runs all the time.
Alarms after 10 minutes: `light_not_on` (light off or unreachable in the light period, also with
the automation off) and `circulation_off`.
Inputs (forms): `runoff_ec_input`, `runoff_ph_input`, `runoff_volume_input`,
`runoff_ppm_input`, `runoff_pot_input` (pot 1–4), `harvest_wet_input`, `harvest_dry_input`, `harvest_extra_input`.

## Buttons
`advance_phase`, `reset_dryback`, `calibrate_field_capacity`, `calibrate_dry_weight`,
`calibrate_reservoir_empty`, `calibrate_reservoir_full`, `submit_runoff`,
`submit_harvest`, `export_csv`, `save_diary`, `test_setup`, `test_pump`, `archive_grow`,
`compare_grows`, `confirm_flower_switch`, `postpone_flower_switch`, `transplanted`
(veg waits for the first 50 % dryback), `start_flush`, `confirm_flush` (pump moved), `stop_flush`.

## Text
`diary_comment`, `diary_image` (path/URL for the day's photo).

## Services
`precision_grow.log_runoff` (per pot: `pot`, `volume_ml`, `ec`, `ph`, `fresh`),
`log_tank_fill` (`ec`, `ph`, optional `added_l` = litres filled in, 0 = only measured;
optional `volume_l`, default level sensor or tank size; optional doses), `set_phase`, `advance_phase`, `set_harvest`,
`add_diary_entry`, `export_csv`, `archive_grow`, `test_setup`, `test_pump`,
`confirm_flower_switch`, `postpone_flower_switch`, `start_flush`, `confirm_flush`, `stop_flush`,
`calibrate_pot` (`pot`, `step`: empty/full), `set_substrate` (`pot`, `coco_g`, `perlite_g`),
`repot` (`action`: start/size/finish/cancel, `container_size_ml` with size), all three need
`entry_id` (while repotting `set_substrate` takes only the new substrate); `reset_safety_limits`,
`calculate_mix` (`volume_l`, optional `target_ec`, `stage`; returns the mix, response only).
All others accept an optional `entry_id`
(otherwise they apply to all configured grows). See `services.yaml` for fields.
