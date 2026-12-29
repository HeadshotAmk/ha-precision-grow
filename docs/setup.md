# Setup guide

Complete walkthrough from installation to a working dashboard.

## 1. Install

Via HACS (custom repository, category Integration) or by copying
`custom_components/precision_grow` into `config/custom_components/`. Restart Home Assistant.

## 2. Add the integration

Settings → Devices & Services → **Add Integration** → *Precision Grow*.
You first choose:

- **New grow** — the full 6-step wizard.
- **Clone grow (template/archive)** — copy all settings from an active grow or an
  archived grow on your Synology; you only set a new name, propagation and age.

## 3. The wizard

1. **Basics** — grow name, *started from* (seed/clone), plant age (days; the start date
   is derived from it), number of plants, substrate, container/pot size, **lights-on time**,
   power price (€/kWh).
2. **Strain** — type a name to auto-fill metadata via Cannlytics (no key), or tick
   *skip lookup* to enter manually.
3. **Confirm strain** — **plant type (regular / autoflower)**, veg time, flower time,
   THC/CBD. These drive the phase timing and the flowering photoperiod.
4. **Sensor mapping** (all optional) — temperature, humidity, weight (load cell),
   reservoir level/distance, CO₂, PPFD, EC, pH, water temperature, light brightness,
   plus the reservoir tank volume (L).
5. **Device mapping** (all optional) — heater, cooler, humidifier, dehumidifier,
   irrigation pump, light, exhaust fan, CO₂ valve.
6. **Power monitoring** — pick the power sensors to track energy/cost. Can be changed later
   under *Configure → Power meters (costs)*; the cost per day counts from the first mapping.
7. **Storage** — photo target and the **media base path** (e.g. `/media/synology`).
   It can be changed later in the general settings; existing files are not moved.

### Several pots (up to 4)

The weight sensor of the wizard is pot 1. More pots: *Configure → Pots and load cells*,
one name and one load cell per pot (one pump with drippers waters all pots). The
steering uses the median pot, the safety (emergency shot) the driest pot
and the anti-drown lock the wettest pot. Keep the order of existing pots: calibration
and logs belong to the pot position. Grows created before 0.6.0 are migrated
automatically (config entry version 2: the weight sensor becomes pot 1, entity IDs stay).
With more than one pot each pot gets its own weight, dryback and runoff-today sensor.

Plants without a scale are named under *Configure → Name plants without a scale*; the names
appear in the runoff log, the grow log and the tables.

## 4. Synology / media (diary photos, CSV, archive)

To store diary photos, CSV exports and grow archives on your NAS (and keep the Pi small):

1. In Home Assistant: **Settings → System → Storage → Add network storage** (SMB/NFS),
   usage **Media**. The share then appears as a path like `/media/synology`.
2. Set that path as the **media base path** in the integration's Storage step.

The integration creates one folder per grow, `<media path>/<grow>_<start date>`:

| Folder | Content |
|---|---|
| `media/` | photos in original quality, `diary.json`, CSV export |
| `diary/` | one Markdown file per day: comment, photos, events, values |
| `reports/` | daily reports |
| `archive/` | copies made with **Archive grow** |

Grows from before v0.16.0 keep their folder `<media path>/<grow>`.

Add photos in the panel: **Grow log → Take photo** (camera,
phones and tablets) or **Add photos** (gallery; JPEG, PNG or WebP, up to 20 MB). While
the NAS is away, new photos wait in `/config/precision_grow/pending` and follow
within an hour after it is back. Thumbnails are kept in `/config/precision_grow/thumbs`;
photos and thumbnails are only served to logged-in users.

## 5. PPFD / DLI without a PAR sensor

If you don't have a quantum sensor, map your light's **brightness** entity and set, in
the Settings tab:

- **PPFD at 100 %** — measure once with e.g. the Photone app at canopy height.
- **PPFD calibration distance** — the distance at which you measured.
- **Light distance (current)** — updated whenever you raise/lower the light.

PPFD is then estimated as `PPFD@100% × brightness% × (cal_distance / current_distance)²`.
Alternatively set **PPFD manual**. Priority: real PAR sensor → estimate → manual.

## 6. Phase automation, regular vs autoflower & the 12/12 switch

- **Start phase:** *seed* starts in **seedling**, *clone* in **clone** (both 14 days by
  default, `phase_days` in the options). Plants entered older than that start in veg.
  Seedling: clone-like climate (VPD 0.8–1.0), P3 dryback 30–35 %, no automatic shots,
  nutrient calculator CalMag only (no Micro/Bloom). Seedling → veg is manual: a push
  from day 14 asks whether the seedling is rooted (usually after 14–21 days).
- **Clone → veg** switches automatically after the phase days; both (also seedling → veg) arm the 50 %
  first dryback after potting up. Undo: `precision_grow.set_phase` with the old phase
  (the phase days then start again).
- **Flower phases** stretch → bulk → ripen follow the flower day automatically.
- **Autoflower:** the photoperiod stays constant; flowering (stretch) starts automatically
  after the veg days.
- **Regular:** when the configured veg time is reached, `binary_sensor.<grow>_flower_switch_due`
  turns on, the alert *Switch to 12/12 possible* stays in the panel and one push is sent.
  Nothing switches on time alone — you **confirm** the switch to flowering or **postpone**
  it by the configured number of days (Settings → *Flower postpone (days)*); after a
  postpone the push repeats once when the new date is reached.
- **12/12 detection:** if the veg photoperiod is set to ≤ 13 h, or the mapped brightness
  entity measured ≤ 13 h of light on the last fully sampled day, an alert and one push
  *12/12 detected – flowering started?* appear. The phase only changes after you confirm.
- **Pushes** (to the notify target from the options, in the HA language de/en): one per
  phase or climate-phase change (old → new phase, steering mode, P3 dryback band, VPD/
  temperature/RH targets, nutrient stage and mix per litre when it changed), one per 12/12
  due date, one for *harvest due*. They are stored in the grow state and not repeated
  after a restart. Drying done stays a panel reminder.

## 7. ESPHome (optional reference hardware)

See [`esphome/README.md`](../esphome/README.md). One ESP32 on a carrier board carries
SHT31, two HX711 scales (one 10 kg load cell each), an ultrasonic reservoir sensor, a
DS18B20 water temperature probe, a float switch and a 1-10 V light dimmer. The ultrasonic
sensor reports distance in mm; calibrate empty/full from the integration's buttons. (The pump runs on a separate Shelly Plug S, mapped as the pump device. Give that plug its own auto-off, see [Pump safety](../README.md#pump-safety-outside-home-assistant).)

Since v0.12.0 the scales send the mean of 30 s every 30 s (`update_interval: 5s`, window 6).
Older configs sent a value every 150 s, too slow for the weight after a shot: flash the new one.

## 8. Blueprints

The blueprints are installed automatically on startup into
`/config/blueprints/automation/HeadshotAmk/` (Settings → Automations → Blueprints; files
you edited yourself are not overwritten). Each one filters entities to this integration, so you
just pick the relevant grow's entities.

> Use **either** the `flower_switch_reminder` (manual confirm, recommended for regular)
> **or** the `phase_scheduler` auto-flip — not both.

> Use **either** the switch *Climate automation* **or** the `vpd_climate_control`
> blueprint — not both. The blueprint stays as a fallback.

### Climate automation (switch *Climate automation*)

Map the devices under Configure → *Devices* (heater, cooler, humidifier, dehumidifier,
exhaust, humidifier fan, humidifier tank-empty sensor), then turn the switch on.

> **Exhaust or circulation?** Map a fan as *Exhaust* only when the automation may switch it off:
> it then runs for heat, humidity and a few minutes per cycle. A carbon filter that runs all the
> time or controls its own speed belongs into *Circulation / carbon filter*, otherwise it gets
> switched off.
Every 30 s the integration decides per device (`climate.py`):

- Target = centre of the phase band, the band is the dead band: a device starts when the
  value leaves the band and stops at the centre.
- Temperature first. Too warm → cooler, else exhaust, else only the alert *too warm, no
  cooling device*. Too cold → heater (never above the band). With a cooler or an
  exhaust: no humidifying while too warm.
- Too warm and too dry without cooler and exhaust → the humidifier holds the VPD, up to the RH
  limit of the phase.
- Too humid → dehumidifier, else exhaust. Too dry → humidifier (not with an empty tank, not
  within the lock time after the dehumidifier, never together with the dehumidifier).
- Day only: temperature and RH in band but air VPD out of band → RH is nudged inside its band.
- Low VPD that the devices cannot fix (no dehumidifier/exhaust, or they already ran 30 min):
  the heater target rises by 0.5 °C every 15 min, at most +2 °C and below the band top. With
  the temperature at the top of the band (or no heater, or the boost at its cap) the status
  becomes *water less*: while it lasts, the steering core raises the P2 buffer by 1 % and
  makes P2 shots 10 % smaller (bounded; P1, P3 and the wilting shot are unchanged).
- Night: the temperature band drops by the phase night drop (CCI pattern, Athena gives no
  night values: 0 °C until stretch, 6 °C in bulk and ripen; override with *night temperature
  drop*, −1 = phase default) and RH uses the night band (bulk 55–62 %, ripen 45–55 %, own
  estimate from CCI). With only a heater the drop happens passively (lights off, exhaust):
  the heater keeps the lower bound and a warm night is the soft status *cooling down for the
  night*, never an alert.
- Exhaust minimum air exchange for odour: on 5 min every 30 min (configurable).
- Protections: minimum on/off times (2 min; dehumidifier 5 min run / 5 min pause), humidifier
  lock 15 min after the dehumidifier, tank-empty lock, humidifier fan run-on 5 min.
  Temperature or RH sensor unavailable or older than 10 min → heater, cooler and humidifier
  off, exhaust keeps its minimum duty. The age counts from the last report, so a sensor that
  stays silent while its value does not change looks dead too: with ESPHome set
  `force_update: true` on temperature and humidity (the shipped YAML does), with other sensors
  choose a reporting interval below 10 min. Unavailable devices are never switched. Commands are
  sent only when the state differs, at most once per minute and device. The grow log gets an
  entry only when the mode changes (e.g. *too warm, no cooling device*), not per switch.

## 9. Dashboard

Install the **Mushroom** and **ApexCharts Card** frontend resources via HACS, then add a
new dashboard from YAML using [`dashboards/precision_grow.yaml`](../dashboards/precision_grow.yaml).
Replace every `grow1` with your grow's slug (find/replace). Verify the exact entity IDs
under Developer Tools → States.

## 10. Calibration checklist

- **Empty pot and substrate:** put the empty pot with saucer and pot feet on its scale and press
  *Save empty pot*. Enter the coco and perlite of this pot as they come out of the bag (moist is
  fine, nothing has to be dried). The panel does this pot by pot (services `calibrate_pot` and
  `set_substrate`); the number *Substrate per pot* still sets one value for all pots. Then plant, water until runoff and
  press *Pot is full*. (A pot weighed with dry substrate can still be saved as *Dry weight*.)
- **Field capacity:** with *Full pot detection* (switch, default on) it is measured by itself on the
  first day and follows the growing plant. The runoff has to drip off beside the scale: keep
  the drain hole of the saucer open. With the switch off, water to runoff, let drain ~20–30 min and
  press *Calibrate Field Capacity*, and again whenever the plant has become heavier.
- **Plant work** (defoliation, lollipopping, training, taking plants out): press *Start plant work*
  first, best after the morning refill when the pots are full, and *Plant work done* at the end.
  Irrigation pauses in between, also for the pots without a scale. Forgotten: it goes on 2 hours
  after the last movement on the scales. What the pots on the scales lost beyond normal drinking
  counts as plant, so also a net or clips pulling on the plant. Without the button a lifted pot
  pauses as well, until 30 minutes after the last pot is back.
- **Runoff bucket:** enter its size. The level is estimated from the runoff of the weighed pots and
  warns at 75 % (red from 85 %). From 95 %, or with a real sensor (*Runoff bucket full*, mapped
  in the sensors), only emergency and backup shots run. Press *Bucket emptied* after emptying.
- **No scale:** without any reading for an hour, *Automatic irrigation* repeats yesterday's shots
  at 70 % while the lights are on, with an alert.
- **Automatic irrigation:** turn on the switch *Automatic irrigation* and disable the
  `dryback_irrigation` blueprint. The flow per pot is learned from the first shots. The
  emergency shot comes by itself when a pot dries back further than the phase allows.
- **Low tank:** below 10 % the pump is locked, and only a refill to 15 % (or a logged tank fill)
  opens it again. A silent level sensor does not open the lock.
- **Reservoir:** press *Calibrate Reservoir Empty* (pump just covered) and
  *Calibrate Reservoir Full*.
- **Load cell (HX711):** set the two `calibrate_linear` points in the ESPHome config.

## 11. Logs: tank fill and runoff (every few days)

Minimal routine, no settings needed (runoff can also be logged in the panel, tab *Root zone*):

1. **Every tank refill:** `precision_grow.log_tank_fill` with `ec`, `ph`
   (optionally `added_l`, `volume_l`, `micro_ml`, `bloom_ml`, `calmag_ml`, `note`).
2. **When emptying the saucers:** per pot `precision_grow.log_runoff` with `pot`
   (index 1–4 or name), `volume_ml`, `ec`, `ph`. Set `fresh: true` only if the runoff was
   collected right after P2; runoff that stood in the saucer for days counts as *aged*
   (evaporation raises its EC, so it is never used to raise the EC). The old fields
   `runoff_ec` / `runoff_ph` still work.

Log the runoff before the new tank fill or at least one hour apart: the runoff is
paired with the newest tank fill logged at least 1 h before it. Both logs appear in the
grow log (diary) of the day.

What happens automatically (water levers first, the feed EC is never changed):

- **Substrate EC estimate** = runoff EC of the last log per pot (lower bound), median pot.
  Between logs the daily runoff gives the trend (below the runoff band = rising).
- **Runoff EC vs feed EC:** target is the feed EC + 0.2 to + 1.0 mS/cm. (The ratio table of the
  Athena Pro line, 1.0–2.33 × feed, belongs to that line only; none of the presets uses it.)
  Too high → one step
  vegetative per day (smaller P2 buffer = more P2 shots, larger P2 shots, runoff target in
  the upper half). Too low → one step generative (fewer/smaller P2 shots, runoff target in
  the lower half), only with a fresh log and the climate in range the day before
  (≥ 70 % of the light samples with temp/RH/VPD in target). At most two steps each way;
  reset at every phase change.
- **Runoff pH below feed pH** → warning *root zone too wet*, the P3 dryback target moves to
  the upper bound.
- **No runoff for 2 days** (CCI) → warning and one step vegetative.
- When the water levers are at their limit, the recommendation sensor suggests the feed
  EC (± 0.2 at the next refill); runoff pH outside 5.8–6.2 (veg) / 5.9–6.3 (flower)
  suggests the feed pH (± 0.2).

## 12. Nutrient calculator and flush (Ironhead, GH Micro + Bloom + CalMag)

Set once in the *Nutrients* tab: **tap water EC** (measure it, default 0.5) and, if known,
the **tap hardness** in °dH (0 = unknown). Everything else is automatic:

- **Stage:** seedling = CalMag only, clone = veg recipe at 50 %, veg = veg recipe, flower = bloom recipe, the last
  *final flush days* (default 7, 0 = off) = no Micro/Bloom, CalMag only, feed EC 0–1 mS.
- **Doses** (Ironhead, mL/L): veg Micro 1.59 / Bloom 2.38 / CalMag 0.40, bloom 1.06 / 2.64 /
  0.40. CalMag by hardness: < 5 °dH full, 5–10 °dH half, > 10 °dH none.
- **Expected EC** = tap EC + about 0.40 mS per mL/L product. Log the doses with every
  `log_tank_fill`: the integration learns the real value per mL/L from the measured tank EC.
- **Log the tank** (*Nutrients* tab, service `log_tank_fill`): litres filled in (`added_l`,
  0 = only measured or pH corrected), measured EC and pH, optionally the doses. The
  calculator can hand its amounts over to the form. The EC you enter is the new starting
  value of the target. Only a fill of at least 90 % of the tank volume teaches the EC per
  mL/L; with `added_l` = 0 the grow log says *Tank measured* and an empty-tank lock stays.
- **Runoff bucket** (size in *Settings*, 0 = none; level estimated from the runoff): warning
  from 75 %, red from 85 %, from 95 % (or with the bucket-full sensor) only emergency and
  backup shots run, so the coco never dries out. Each level pushes once; press *Bucket
  emptied* afterwards.
- **Target EC** for the next refill: the last tank EC is held; it moves by ± 0.2 only when
  the root zone recommends it *and* the last two runoff logs agree. The mix sensors show the
  doses for the refill volume (tank volume minus reservoir level, else the full tank).
- Mixing order: CalMag → Micro → Bloom → stir → measure EC → pH last (5.8–6.2) → EC again.
- **Flush:** recommended when the runoff EC is 1.5 mS/cm or more above the feed or the runoff
  pH is outside 5.3–6.8 on two logs. *Start flush* (lights-on only, load cell needed)
  pauses the irrigation first. Put the pump into a separate container with the flush solution
  and confirm it: now shots of the maximum size run about every 10 min until each pot got the
  set *flush volume per pot*. Then the irrigation pauses again until you confirm that the pump
  is back in the tank; a push reminds you every 30 min. *Cancel* works before the first shot. The panel recommends a volume: refill plus 25 % of the substrate as runoff (750 mL
  at 3 L). Empty saucers or bucket first.
  Mix the flush solution shown in the panel (feed EC − 0.5, CalMag stays in, pH 6.0–6.5).
  The amount includes 1 L reserve, no sensor watches that container.
  All pump safety gates stay active; only the saturation lock and the tank locks (the pump is
  not in the tank) are ignored.
- **After the flush** (if at least half of the volume was given) the *To do* list and the
  flush card ask for the runoff twice. Right after it, best the last runoff: it shows whether
  the flush worked (more than 1.0 mS/cm above the flush solution = volume not enough). The
  next day at the normal watering: this value counts for the steering, older logs and those
  of the flush day are ignored. If it is too high again, measure the tank EC before replacing
  the tank. Tank 0.4 mS/cm or more above the target: dilute with water and set the pH again; replace it only if
  pH or mix are off or the solution is old. Tank fine: salt builds up in the pot, more runoff
  per day helps, if needed a lower feed EC.

## 13. Phases and transplant

The flower phase follows the flower day automatically (stretch W1–4, bulk from W5,
finish the last 14 days). Picking a phase in the select overrides this until the next
phase boundary. The 12/12 switch (veg → stretch) and the harvest stay manual.

### Repotting into new pots

Use the guided repotting in the panel: tab **Settings**, **Repotting** above the pot
calibration. Irrigation pauses from then on, the header is red on every tab and a push
reminds you every 2 hours.

1. Enter the new pot size in litres (comma or dot).
2. For each scale: put the new empty pot with saucer and feet on it and weigh it
   (**Save empty pot**).
3. Weigh and enter only the **new** coco and perlite. The substrate of the old pot moves
   along and is added by itself.
4. Put the plant in, water until runoff, wait until it stops dripping, press **Pot is full**.
   The plant weight known from the old pot is taken off, so it does not count as water.
5. Press **Repotting done**. Veg then waits for the first 50 % dryback before P1.

**Cancel** is offered only before the first weighing (empty pot or substrate); after that the
repotting has to be finished. **Repotting done** needs the new size and every pot with a
working scale weighed as full. A pot whose scale sends no value does not block it; if it was
never weighed, the values of the old pot are dropped (the heavier new pot would look wet).
Check the scales before you start, and calibrate such a pot as soon as its scale works again. Plants without a scale are just repotted.

The button **Transplanted** remains for a transplant without new weighing (for example
without scales): veg waits for the first 50 % dryback before P1.
