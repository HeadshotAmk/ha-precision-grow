# Precision Grow

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-orange.svg)](https://github.com/hacs/integration)
[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE)

A full-featured, user-friendly Home Assistant integration for indoor growers — an
open-source alternative to commercial controllers like TrolMaster, Growlink and
Argus Controls.

Precision Grow turns your existing sensors and smart plugs into a precision grow
controller: it calculates VPD/LVPD, DLI, substrate dryback and transpiration,
tracks phases and irrigation day-phases (P0–P3), gives nutrient recommendations
from runoff readings, tracks energy cost and cost-per-gram, and ships ready-made
automation blueprints and a complete Mushroom + ApexCharts dashboard.

> ⚠️ **Disclaimer:** This software is provided as-is for home/hobby use. Growing
> cannabis is regulated differently around the world — comply with your local laws.

---

## Features

- **Climate:** VPD, Leaf VPD, DLI (with target band), per-phase status (optimal/high/low)
- **Substrate / irrigation:** relative dryback % (vs. the weight after the last shot),
  dryback rate (%/h), transpiration (g/h), P0–P3 day-phase, runoff per day in % of the
  substrate volume vs. the phase target
- **Automatic irrigation (steering core):** switch *Automatic irrigation* (default off) lets
  the integration drive the pump itself, following the Athena precision strategy:
  stretch W1–4 generative, bulk vegetative, finish = last 2 weeks (EC vegetative, dryback
  generative). P0 until lights-on + 1 h, stretch + 2 h (earlier if P0 dryback > 5 %), P1 shots of 3 % every
  20 min until FC + runoff (vegetative) or up to FC (generative), P2 holds the peak (shot when
  3 % below it, size = measured dryback, 1–6 %; veg only above 20 %), the last shot is planned
  from the measured day/night/P0 dryback rates (3-day mean, max ±15 min per day) so the P3
  target is reached at lights-on. Safety: emergency 2 % shot + alarm at the wilting point
  (dryback > target max + 10 %, also at night; with a full runoff bucket already in the middle
  of the night target, at most 45 %), P1 delay of up to
  4 h when the substrate is still wet, no single shot above 6 %. The flow per pot is learned
  from the weight rise of shots. Needs the dry weight of the pot, weighed once before planting. Disable the
  `dryback_irrigation` blueprint when the automatic is on. Stretch starts P1 at lights-on
  + 2 h (CCI, inside Athena's 30 min–2 h).
- **Climate automation:** switch *Climate automation* (default off) drives heater, cooler,
  humidifier, dehumidifier, exhaust and humidifier fan from the phase bands (dead band,
  temperature before humidity, VPD as outer check, CCI night drop from bulk on, heater
  boost and "water less" on persistent low VPD, compressor/lock/tank/run-on protections,
  safe state on sensor loss). Replaces the `vpd_climate_control` blueprint — do not run both.
- **Full pot from the scale:** P1 waters until a shot no longer makes the pot heavier. That weight
  is the field capacity of the day, what it gained since the first one is the plant. So the
  plant weight never counts as water, a defoliation is noticed, and nothing has to be calibrated
  again during the grow. Works with up to four scales on one pump: P1 waits for every pot,
  dryback uses the median, the emergency shot the driest pot. The runoff has to drip off beside the
  scale (switch *Full pot detection*, default on; off = fixed field capacity)
- **Plant work:** a button pauses the irrigation for defoliating and training, also a running
  shot; the weight change becomes plant weight, not water. A lifted pot pauses as well. Forgotten
  or a scale that never stands still: it goes on by itself. No decision on a moving scale
- **Backup mode:** no scale for an hour: yesterday's shots at 70 % while the lights are on
- **Pump failures:** a lost "off" is repeated every 30 s until the pump is off, a start that never
  happens is dropped and tried again after 5 minutes; both raise an alert, as does an unreachable
  plug. Set an auto-off in the plug itself as well: it also works without Home Assistant. After an
  outage P1 fills the pots up again. Emergency shots also run beyond the shots per day and have
  a reserve of 15 min beyond the pump time per day, with an alert
- **Daily report:** at lights-off the night before and the light period become one report: shots,
  runoff, night dryback, root zone, climate with the share of time in range, DLI, power, alerts and
  events. Shown in the panel, sent as a push with three lines (with a link into the panel for the
  Companion app; can be switched off in the general settings) and written as
  `<media path>/<grow>/reports/YYYY-MM-DD.html`. If the storage is away, the file follows with the
  next report. Values that were not measured are named as such, never estimated
- **Runoff bucket:** estimated level with a warning at 75 %, or a real sensor that stops the pump
- **Dry weight without drying:** empty pot on the scale + substrate as bought (coco brick, perlite)
- **Alerts from the scales:** no water arrives at a pot, runoff does not leave the scale, two pots
  dry back very differently (thirst or dripper)
- **PPFD without a PAR sensor:** estimate from light brightness % with a one-time
  calibration (PPFD @ 100 % + distance, inverse-square corrected), or enter it manually
- **Auto vs regular:** plant type aware. Regular plants get a **manual 12/12 confirmation
  reminder** (confirm or postpone X days); autoflowers keep a constant photoperiod
- **Nutrients:** manual runoff entry → EC/pH trend analysis and a nutrient
  recommendation (increase / keep / reduce EC, flush, check roots)
- **Energy & cost:** kWh per device, running cost, daily cost, and €/g after harvest
- **Reservoir:** ultrasonic (JSN-SR04T) distance → % and liters via 2-point calibration, low/critical alerts
- **Irrigation safety layer (fail-safe):** kill switch, hard max-shot watchdog (forces the
  pump off; default derived from a 6 % shot at the flow), daily shot/runtime caps, anti-drown
  gate (weight vs full saturation, so vegetative peaks above FC stay possible) and
  reservoir dry-run protection (ultrasonic level and an optional tank float switch, which also
  blocks while offline) — enforced in the integration, independent of any automation
- **Substrate sensors (optional):** map a VWC/EC probe (e.g. TEROS-12, TDR) and the
  integration switches the dryback source from weight to **VWC (relative to the peak
  since the last shot)** and computes **pore-water EC** (Hilhorst model) for EC steering
- **Grow diary:** automatic daily value snapshots + your comment and photo per day,
  stored on your Synology with on-device thumbnails
- **Archive, clone & A/B compare:** archive a finished grow to your NAS, clone any
  active or archived grow as a template, and compare two grows side by side
- **Test my Setup:** one click measures and validates every mapped sensor/device
  (humidifier raises RH, heater raises temp, …); the pump test is guarded by a
  confirmation and validated via the falling reservoir level
- **11 automation blueprints** and a **6-tab dashboard** included

---

## Installation (HACS)

1. HACS → Integrations → ⋮ → **Custom repositories**
2. Add `https://github.com/HeadshotAmk/ha-precision-grow` as category **Integration**
3. Install **Precision Grow**, then restart Home Assistant
4. Settings → Devices & Services → **Add Integration** → *Precision Grow*

Manual install: copy `custom_components/precision_grow` into your `config/custom_components/` and restart.

---

## Quick start

1. **Add the integration.** Choose **New grow** (or **Clone grow** from a template/archive).
2. **Basics:** name, seed/clone, plant age, substrate, container/pot size, lights-on time, power price.
3. **Strain:** type a name for automatic metadata (Cannlytics, no key) or skip; then confirm
   **plant type (regular/auto)**, **veg/flower time**, THC/CBD.
4. **Map your sensors and devices** (all optional): temperature, humidity, weight (HX711),
   reservoir distance (JSN-SR04T ultrasonic), irrigation tank float switch, CO₂, PPFD, EC, pH, light
   brightness, plus heater, cooler, humidifier, pump, light, exhaust, …
   > **Exhaust or circulation?** Map a fan as *Exhaust* only when the automation may switch it off:
   > it then runs for heat, humidity and a few minutes per cycle. A carbon filter that runs all the
   > time or controls its own speed belongs into *Circulation / carbon filter*, otherwise it gets
   > switched off.
   Change the sensor mapping later via **Reconfigure** on the integration entry.
5. **Storage:** set the media base path (e.g. your Synology mount `/media/synology`).
6. The **blueprints** are installed automatically on startup (see below); add the **dashboard**.
7. **Calibrate each pot once** (Settings tab of the panel, details in [First run](#first-run-with-load-cells)):
   empty pot on the scale → *Save empty pot*, enter *Substrate per pot, as bought*, plant,
   water until runoff → *Pot is full*.
8. **Alerts on your phone:** set *Push alerts to* to your phone (see [Alerts on your phone](#alerts-on-your-phone)).
9. **Pump safety outside Home Assistant:** give the pump plug its own auto-off (see
   [Pump safety](#pump-safety-outside-home-assistant)). Then turn on *Automatic irrigation*.

See [docs/setup.md](docs/setup.md) for the full walkthrough and [docs/sensors.md](docs/sensors.md)
for the complete entity reference.

---

## First run with load cells

**Build.** Each scale carries the pot, its saucer and the pot feet. The saucer needs a drain
hole: the runoff has to drip off *beside* the scale (into a tray or bucket). Runoff that stays on
the scale hides when a pot is full and blocks *Full pot detection*. Keep the cable and the
HX711 dry. With several plants on one pump, put the thirstiest and the most frugal plant on the
scales; plants without a scale get the same water but are not watched.

**Calibrate, once per pot and grow** (panel, tab Settings, one pot at a time):

1. Put the **empty pot** with saucer and pot feet on its scale and press **Save empty pot**.
2. Weigh the **coco** and the **perlite** that go into this pot, straight from the bag, and enter
   both. Moist is fine, nothing has to be dried.
   Empty pot + substrate is the dry weight; without the entry nothing is estimated and
   *Automatic irrigation* waits.
3. Plant, water until runoff, let it drip and press **Pot is full**.

That is all. From then on *Full pot detection* (switch, default on) waters P1 until a shot no
longer makes the pot heavier. That weight is the field capacity of the day; what it gained
since the first one is the plant. Field capacity, dry weight and the emergency shot line follow the
growing plant, also a net or clips pulling on it.

**Repotting:** press **Repotting** in the settings. The panel leads through the new pot size and,
per scale, empty pot, new coco and perlite, then plant, water and **Pot is full**. Irrigation
pauses until **Repotting done**. See [docs/setup.md](docs/setup.md#repotting-into-new-pots).

**Plant work** (defoliating, lollipopping, training, taking plants out of the tent):

- Press **Start plant work** at the top of the panel. The header turns red on every tab until you
  press **Done**. Irrigation pauses in between,
  for all plants, also a running shot. Forgotten: it goes on 2 hours after the last movement
  on the scales.
- Best after the morning refill, when the pots are full. A long pause before the first shot of
  the day lets the pots dry back too far.
- Whatever the pots on the scales lost beyond normal drinking counts as plant, not as water.
- Without the button a pot lifted off its scale pauses the irrigation as well, until 30 minutes
  after the last pot is back. No decision is made while a scale moves.

**Runoff bucket:** enter its size (*Runoff bucket*). The level is estimated from the runoff of
the weighed pots and warns at 75 %; press **Bucket emptied** after emptying it. Size 0 = no bucket, no warning. Only a real
sensor at the bucket (*Runoff bucket full*, mapped under Reconfigure) stops the pump.

**When a scale fails:** an alert names the scale and the other scales go on steering. Without
any scale for an hour, *Automatic irrigation* repeats yesterday's shots at 70 % while the lights
are on, with an alert, until a scale is back.

**ESPHome:** use the config from this repository. Since v0.12.0 the scales send the mean of
30 s every 30 s; older configs sent a value only every 150 s, too slow for the weight after a shot.

---

## Pump safety outside Home Assistant

The integration switches the pump off after every shot and has its own watchdog, but both run
in Home Assistant. A pump that is still on when Home Assistant is back after a restart is switched
off at once. While Home Assistant hangs or restarts, only the pump plug itself can stop it. Set this once on the plug, e.g. a Shelly Plus Plug S (app or web
interface):

- **Auto off** after about 300 s. The longest regular shot (6 % of a 3 L pot) takes under 3
  minutes; a longer run is never intended.
- **Power on default / Action on power on: Off**, so the pump does not start by itself after a
  power cut.

Test it once with the hose in a bucket. Optionally let an external uptime monitor watch Home
Assistant itself: a `rest_command` that calls the monitor's push URL every minute (keep the URL in
`secrets.yaml`) alerts you when Home Assistant, its host or the internet at home is down.

---

## Alerts on your phone

The simplest way is the **Home Assistant Companion app**: it registers a notify entity
(`notify.<phone>`). Enter it in the integration options (Configure → General settings → **Push
alerts to**). The messages go out through the app's push service, so they also reach you away
from home without a VPN or open ports; only opening the dashboard needs access to Home
Assistant. Telegram works as well, see below.

A critical alert is sent the moment it first appears. An alert that comes and goes is sent at most
once in 2 hours. A critical alert that returns and stays for 10 minutes is sent sooner, but not
twice within 30 minutes. "All clear" is sent only after a critical alert that lasted at least 10
minutes.

---

## Hardware (reference setup)

All sensors on a single ESP32 (see [`esphome/`](esphome/)):

| Sensor | Bus / pin | Function |
|---|---|---|
| SHT31 | I²C 0x44 | Temperature + humidity |
| 2 × HX711 + load cell | DOUT/CLK | Weight per pot → dryback / transpiration |
| AJ-SR04M / JSN-SR04T (ultrasonic) | trigger/echo | Reservoir level (distance → % → L) |
| DS18B20 | 1-Wire | Irrigation water temperature |
| Float switch | GPIO | Humidifier tank empty |
| Float switch | GPIO | Irrigation tank empty (blocks the pump) |
| PC817 dimmer | PWM | 1-10 V light dimming (e.g. Mars Hydro FC via RJ12) |

The integration is device-agnostic — any sensor/switch entity works. Example: a
**Mars Hydro FC** light (via its HACS integration) maps to the *Light* device and the
*Light brightness* source; an **AC Infinity** humidifier, **Shelly** plugs, etc.

---

## Strain data

Flowering/veg time is **breeder-/seed-specific and not available in any free API**, so
Precision Grow uses **manual entry as the primary source** (from your seed packet),
pre-filled with sensible defaults and an extensible community database
([`custom_components/precision_grow/data/strains_community.json`](custom_components/precision_grow/data/strains_community.json)).
**Cannlytics** (free, no key) is used only for metadata enrichment (THC/CBD/terpenes/effects).

---

## Blueprints

Installed automatically on every Home Assistant start into
`/config/blueprints/automation/HeadshotAmk/` (new and updated blueprints are copied;
files you edited yourself are never overwritten, a warning is logged instead). Create
automations under Settings → Automations → Blueprints.

| Blueprint | Purpose |
|---|---|
| `vpd_climate_control` | Humidifier/dehumidifier/heater by VPD status, with interlock, min run/pause, humidifier lockout, off delay, optional tank-empty sensor and optional humidifier fan with run-on time |
| `dryback_irrigation` | Fallback: pump shots by dryback target, only in P1/P2 (do not combine with *Automatic irrigation*) |
| `phase_scheduler` | Light follows the photoperiod (optional auto veg→flower) |
| `flower_switch_reminder` | **Manual 12/12 confirm** with postpone (regular plants) |
| `light_autodim` | Brightness per phase (e.g. Mars Hydro) |
| `training_reminders` | Lollipopping / defoliation / flush / harvest reminders |
| `reservoir_alert` | Low/critical reservoir notifications |
| `drying_phase_control` | RH/temp control during drying |
| `daily_runoff_reminder` | Daily reminder to measure runoff |
| `phase_switch_reminder` | Athena-style phase-length reminders (clone/stretch/bulk/ripen/drying) |
| `co2_control` | Day/night CO2 setpoint with hysteresis + **1800 ppm safety cutoff** |

---

## Panel

The integration adds a **Precision Grow** entry to the sidebar (no extra cards or HACS
frontend plugins needed). It shows one grow at a time, with a selector when you have
several, and eight tabs:

- **Overview:** the grow's status (phase, week and day, steering mode, day phase P0–P3,
  automatic on/off, alerts, a strip of today's light period with the current and planned
  day phases), a *To do* list (12/12 switch, next phase, flush, log runoff, refill the tank
  with the mix amounts, calibration, training, remaining alerts) and the key readings, each on
  a scale with its target band: dryback, runoff today, substrate EC, VPD, temperature and
  humidity, DLI so far, tank, next shot, next training. Main chart: pot weight 24 h with
  day-phase bands, field capacity, peak target, dryback target band, emergency shot line, shot
  markers and the previous day dashed.
- **Irrigation:** automatic and safety switches, steering state, pot weight 24 h per pot,
  night dryback per night and runoff per day inside their target bands, dryback rates.
- **Root zone:** substrate EC estimate, runoff EC against the feed, pH delta, days without runoff, steering
  bias, next-refill recommendation; feed EC vs. runoff EC per pot and substrate estimate,
  feed pH vs. runoff pH; last runoff and the runoff form (pot, fresh flag).
- **Climate:** readings with target bands, VPD map (temperature × humidity with the target
  zone, current point and the last 24 h), temperature/humidity/VPD 24 h, DLI today against
  its target pace, transpiration.
- **Nutrients:** feed EC/pH (7 days), nutrient calculator, flush programme.
- **Grow log:** phase timeline, next training step, diary form and entries.
- **Reports:** the daily report, one day at a time, then energy today and in total, kWh per
  device, extra costs, cost per gram and harvest.
- **Settings:** lights-on time and photoperiods, PPFD estimate (reference PPFD and
  distances), phase (select, next phase, 12/12 confirm/postpone), calibration (reservoir
  empty/full, per pot: empty pot, substrate, full pot; runoff bucket, leaf offset) with the
  current raw value, safety limits (expert section, automatic unless you override them), grow data, and tools (setup test, pump test, CSV export,
  mute alerts, dryback reset, archive). Risky actions need a second click within 5 s.

Missing data is named with the step that fills it (no runoff log yet, no light reading,
pots not calibrated) instead of showing "unknown". The panel follows the active Home
Assistant theme (light and dark). Tap a reading to open the entity's details, or the tab
that fixes a missing value. Forms call the integration's services for the
selected grow. The panel is visible to all users; HA permissions apply as usual. Panel
texts are English and German; alerts carry a `key` and `params` so they are translated
too (the English `message` stays for notifications).

Phase changes are logged from v0.2.0 on. Grows created earlier show their current phase
since its start date; the time before is shown as unknown.

## Dashboard (YAML, optional)

A complete 6-tab Mushroom + ApexCharts dashboard is in
[`dashboards/precision_grow.yaml`](dashboards/precision_grow.yaml)
(Overview, Irrigation, Nutrients, Energy & cost, Grow log, Settings).

**Prerequisites (HACS frontend):** [Mushroom](https://github.com/piitaya/lovelace-mushroom)
and [ApexCharts Card](https://github.com/RomRider/apexcharts-card).
Replace the `grow1` prefix with your grow's slug.

---

## Telegram alerts (alternative, no open ports)

All Precision Grow alerts (irrigation safety, pump watchdog, setup/pump tests, CSV export,
archive, comparisons — plus every blueprint notification) can be pushed to a Telegram bot.
Telegram is **outbound only**: Home Assistant connects to the Telegram API, so you do
**not** need port forwarding, a public URL or any inbound access to your instance.

### 1. Create the bot

1. In Telegram, open a chat with [@BotFather](https://t.me/BotFather) and send `/newbot`.
   Follow the prompts and store the **API token**.
2. Get your **chat ID**: send any message to [@id_bot](https://t.me/id_bot) and note the ID.
3. Open the link BotFather gave you for your new bot and send `/start`
   (bots cannot message you before you started the chat).

### 2. Add the Telegram bot integration in HA

1. **Settings → Devices & services → Add integration → "Telegram bot"**.
2. Platform: **Broadcast** (send-only — nothing is exposed, not even polling).
3. Paste the **API token**, leave the API endpoint at the default.
4. After setup, open the integration entry → three-dots menu → **Add allowed chat ID**
   and enter your chat ID.
5. HA creates a notify entity per chat, e.g. `notify.<botname>_<chat>`
   (check **Settings → Devices & services → Entities**, filter "notify").

No `configuration.yaml` editing is required — this is all UI (HA 2024.8+).

### 3. Point Precision Grow at the bot

**Integration alerts:** Settings → Devices & services → Precision Grow → **Configure**
→ *General settings* → **Push alerts to** → enter the notify entity, e.g.:

```text
notify.growbot_123456789
```

Alternatively enter an action like `telegram_bot.send_message`
(broadcasts to **all** allowed chat IDs) or a legacy notifier `notify.<name>`.
Leave empty to keep banner-only notifications.

**Blueprint alerts** (reservoir, training, flower/phase switch, …): set the
*Notify service* input of the blueprint to `telegram_bot.send_message`.

### 4. Test

Developer tools → Actions → `notify.send_message` with your notify entity, or press
**Test setup** on the dashboard — the result should arrive in Telegram.

## Known issues & limitations

- **VWC/EC substrate sensors and the CO2 blueprint are implemented to spec but not yet
  validated on real hardware** (the maintainer runs a load-cell setup). Feedback from
  real TDR/CO2 setups is very welcome — see "Support the project".
- **Photo upload:** Home Assistant core has no generic file-upload card. Diary photos
  are referenced by path/URL (upload via the HA media browser into the grow's media
  folder); the integration then renames the file and creates an on-device thumbnail.
- **Device test safety:** `test_setup` / `test_pump` switch devices on for a few seconds
  and turn them off again in a `finally` block, with an additional `async_call_later`
  watchdog that force-offs the device shortly after the planned duration (covers
  cancellation/reload). A full Home Assistant **process crash** during the test could
  still leave a device on — for the pump this is flooding-relevant, so always place the
  sprinklers in a container before running the pump test (the service warns you) and keep
  the duration short.
- **Single instance per grow:** no `unique_id` duplicate detection — this is intentional
  to allow multiple grows.
- **Cloud light (e.g. Mars Hydro):** if you map a cloud-based light, automations depend
  on that cloud + internet connection.

## Support the project

Precision Grow is free and open source (GPLv3), built and tested on hobby hardware.
If it saves your grow (or your wallet), you can support development:

[![Ko-fi](https://img.shields.io/badge/Ko--fi-Buy%20me%20a%20coffee-FF5E5B?logo=ko-fi&logoColor=white)](https://ko-fi.com/headshotamk)

Hardware donations (VWC/EC substrate probes, CO2 gear) help the most — those
features are currently implemented to spec but untested on real hardware.
Bug reports from real setups are just as valuable: please open an
[issue](https://github.com/HeadshotAmk/ha-precision-grow/issues).

## License

GPLv3 — see [LICENSE](LICENSE). Contributions welcome, see [CONTRIBUTING.md](CONTRIBUTING.md).
