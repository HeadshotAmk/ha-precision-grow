"""Daily report: one entry per plant day, closed at lights-off.

Pure functions (no Home Assistant imports) so they are tested without HA.

A report covers the 24 h up to lights-off: the night before and the light
period. A collector samples the climate and the alerts in every update cycle;
at lights-off it becomes the report together with the shot, runoff and tank
logs. The key is the date of the lights-on, so lights over midnight work.
Values that were not measured are None and shown as such, never estimated.
"""
from __future__ import annotations

from collections.abc import Callable
from datetime import datetime, timedelta
from html import escape
import re
from typing import Any

REPORTS_MAX = 200        # longer than a grow
SAMPLE_GAP_S = 600       # a longer pause between two samples counts as a gap
PARTIAL_GAP_MIN = 60     # from here on the report is marked as incomplete
CLIMATE_METRICS = ("temp", "humidity", "vpd")

_PLACEHOLDER = re.compile(r"\{(\w+)\}")


# --------------------------------------------------------------- collector #

def report_window(
    now: datetime, lights_on_at: datetime, lights_off_at: datetime
) -> tuple[str, datetime]:
    """(key, end) of the report that ``now`` belongs to.

    During the night the running report is already the one of the coming day.
    """
    if now < lights_off_at:
        return lights_on_at.date().isoformat(), lights_off_at
    day = timedelta(days=1)
    return (lights_on_at + day).date().isoformat(), lights_off_at + day


def new_collector(
    key: str, now: datetime, end: datetime, kwh: float | None, first: bool
) -> dict[str, Any]:
    """Empty collector; ``first``: nothing ran before, so the start may be missing."""
    gap = 0.0
    if first:
        gap = max(0.0, (now - (end - timedelta(days=1))).total_seconds() / 60.0)
    return {
        "key": key,
        "start": now.isoformat(),
        "end": end.isoformat(),
        "ts": now.isoformat(),
        "gap_min": round(gap, 1),
        "kwh0": kwh,
        "climate": {},
        "alerts": {},
        "last": {},
    }


def is_due(col: dict[str, Any], key: str, now: datetime) -> bool:
    """The collected plant day is over (or the light window moved past it)."""
    return key > col["key"] or (key == col["key"] and now >= datetime.fromisoformat(col["end"]))


def _add_value(slot: dict[str, Any], value: float, minutes: float) -> None:
    slot["min"] = value if slot.get("min") is None else min(slot["min"], value)
    slot["max"] = value if slot.get("max") is None else max(slot["max"], value)
    slot["sum"] = slot.get("sum", 0.0) + value * minutes
    slot["minutes"] = slot.get("minutes", 0.0) + minutes
    slot["last"] = value


def sample(
    col: dict[str, Any],
    now: datetime,
    light: bool,
    climate: dict[str, float | None],
    bands: dict[str, Any],
    alerts: list[dict[str, Any]],
) -> None:
    """Add one update cycle. ``bands`` are the day targets, judged with light only."""
    seconds = max(0.0, (now - datetime.fromisoformat(col["ts"])).total_seconds())
    col["ts"] = now.isoformat()
    if seconds > SAMPLE_GAP_S:
        col["gap_min"] = round(col["gap_min"] + seconds / 60.0, 1)
        seconds = 0.0
    minutes = seconds / 60.0
    part = "day" if light else "night"
    for metric in CLIMATE_METRICS:
        value = climate.get(metric)
        if value is None:
            continue
        entry = col["climate"].setdefault(metric, {})
        _add_value(entry.setdefault(part, {}), float(value), minutes)
        band = bands.get(metric)
        if light and band:
            entry["band"] = [float(band[0]), float(band[1])]
            entry["judged"] = entry.get("judged", 0.0) + minutes
            if band[0] <= value <= band[1]:
                entry["ok"] = entry.get("ok", 0.0) + minutes
    for alert in alerts:
        if alert.get("severity") not in ("warning", "critical"):
            continue
        name = alert.get("key") or alert.get("message") or ""
        pot = (alert.get("params") or {}).get("pot")
        old = col["alerts"].setdefault(
            f"{name}|{pot or ''}", {"first": now.isoformat(), "minutes": 0.0}
        )
        old["minutes"] = round(old["minutes"] + minutes, 2)
        old["severity"] = (
            "critical" if "critical" in (old.get("severity"), alert["severity"]) else "warning"
        )
        old.update({k: alert.get(k) for k in ("key", "message", "params")})


# ------------------------------------------------------------------ report #

def _within(entry: dict[str, Any], start: datetime, end: datetime) -> bool:
    try:
        ts = datetime.fromisoformat(str(entry.get("ts")))
    except ValueError:
        return False
    if ts.tzinfo is None:
        ts = ts.replace(tzinfo=start.tzinfo)
    return start <= ts < end


def _stats(slot: dict[str, Any] | None, digits: int) -> dict[str, float] | None:
    if not slot:
        return None
    minutes = slot.get("minutes", 0.0)
    avg = slot["sum"] / minutes if minutes > 0 else slot["last"]
    return {
        "min": round(slot["min"], digits),
        "avg": round(avg, digits),
        "max": round(slot["max"], digits),
    }


def _climate_report(climate: dict[str, Any]) -> dict[str, Any]:
    out: dict[str, Any] = {}
    for metric in CLIMATE_METRICS:
        entry = climate.get(metric)
        if not entry:
            out[metric] = None
            continue
        digits = 2 if metric == "vpd" else 1
        judged = entry.get("judged", 0.0)
        out[metric] = {
            "day": _stats(entry.get("day"), digits),
            "night": _stats(entry.get("night"), digits),
            "band": entry.get("band"),
            "in_range_pct": round(entry.get("ok", 0.0) / judged * 100) if judged > 0 else None,
        }
    return out


def build_report(
    col: dict[str, Any],
    closed_at: datetime,
    state: dict[str, Any],
    *,
    plants: int,
    has_pump: bool,
    kwh: float | None,
    price: float,
) -> dict[str, Any]:
    """Turn the finished collector and the stored logs into a report."""
    start = datetime.fromisoformat(col["start"])
    silent = (closed_at - datetime.fromisoformat(col["ts"])).total_seconds()
    gap_min = col["gap_min"] + (silent / 60.0 if silent > SAMPLE_GAP_S else 0.0)
    last = col.get("last") or {}
    shots = [s for s in state.get("shot_log") or [] if _within(s, start, closed_at)]
    ml = sum(float(s.get("ml") or 0.0) for s in shots)
    kinds: dict[str, int] = {}
    for shot in shots:
        kind = str(shot.get("kind") or "manual")
        kinds[kind] = kinds.get(kind, 0) + 1
    irrigated = has_pump or bool(shots)
    used = None
    if kwh is not None and col.get("kwh0") is not None:
        used = round(max(0.0, kwh - col["kwh0"]), 3)
    events = [
        event
        for _, entry in sorted((state.get("diary") or {}).items())
        for event in entry.get("events") or []
        if _within(event, start, closed_at)
    ]
    night = next(
        (h.get("dryback") for h in reversed(state.get("p3_history") or [])
         if h.get("date") == col["key"]),
        None,
    )
    runoff = [
        {k: e.get(k) for k in ("ts", "pot", "pot_name", "runoff_ec", "runoff_ph",
                               "input_ec", "input_ph")}
        for e in state.get("runoff_log") or [] if _within(e, start, closed_at)
    ]
    fills = [
        {k: e.get(k) for k in ("ts", "volume_l", "ec", "ph")}
        for e in state.get("tank_log") or [] if _within(e, start, closed_at)
    ]
    return {
        "date": col["key"],
        "start": col["start"],
        "end": closed_at.isoformat(),
        "gap_min": round(gap_min),
        "partial": gap_min >= PARTIAL_GAP_MIN,
        "phase": last.get("phase"),
        "day_total": last.get("day_total"),
        "flower_day": last.get("flower_day"),
        "irrigation": {
            "shots": len(shots) if irrigated else None,
            "kinds": kinds,
            "ml_per_plant": round(ml) if irrigated else None,
            "total_l": round(ml * plants / 1000.0, 2) if irrigated else None,
            "runoff_pct": last.get("runoff_pct"),
            "runoff_target": last.get("runoff_target"),
        },
        "root": {
            "night_dryback": round(night, 1) if night is not None else None,
            "dryback_target": last.get("dryback_target"),
            "pore_ec": last.get("pore_ec"),
            "runoff": runoff,
        },
        "pots": last.get("pots") or [],
        "climate": _climate_report(col["climate"]),
        "light": {"dli": last.get("dli"), "target": last.get("dli_target")},
        "tank": {"fills": fills, "left_l": last.get("tank_l")},
        "energy": {
            "kwh": used,
            "eur": round(used * price, 2) if used is not None else None,
        },
        "alerts": sorted(
            ({**a, "minutes": round(a["minutes"])} for a in col["alerts"].values()),
            key=lambda a: (a["severity"] != "critical", a["first"]),
        ),
        "events": events,
        "saved": False,
    }


def add_report(reports: list[dict[str, Any]], report: dict[str, Any]) -> None:
    """Append ``report`` (a second one of the same day replaces the first)."""
    reports[:] = [r for r in reports if r.get("date") != report["date"]]
    reports.append(report)
    reports.sort(key=lambda r: r["date"])
    del reports[:-REPORTS_MAX]


# -------------------------------------------------------------------- text #

_TEXT: dict[str, dict[str, str]] = {
    "en": {
        "title": "Daily report", "irrigation": "Irrigation", "root": "Root zone",
        "climate": "Climate", "light": "Light", "tank": "Tank", "energy": "Power",
        "alerts": "Alerts", "events": "Events", "pots": "Plants",
        "none": "not measured", "no_alerts": "No alerts", "shot": "shot", "shots": "shots",
        "per_plant": "per plant", "total": "Total", "runoff": "Runoff", "target": "target",
        "night_dryback": "Night dryback", "runoff_ec": "Runoff EC", "runoff_ph": "Runoff pH",
        "pore_ec": "Substrate EC", "temp": "Temperature", "humidity": "Humidity", "vpd": "VPD",
        "day": "Lights on", "night": "Night", "in_range": "in range with light",
        "in_range_short": "in range",
        "alert_one": "1 alert", "alert_many": "{n} alerts", "fill": "Fill", "left": "Tank left at lights-off",
        "partial": "Incomplete: about {h} h without data.", "grow_day": "Day {n}",
        "flower_day": "flower day {n}", "dryback_off": "Dryback at lights-off",
        "minutes": "min", "avg_hint": "Average, below it min to max. Targets are judged with lights on only.", "plant": "Plant",
    },
    "de": {
        "title": "Tagesbericht", "irrigation": "Bewässerung", "root": "Wurzelzone",
        "climate": "Klima", "light": "Licht", "tank": "Tank", "energy": "Strom",
        "alerts": "Warnungen", "events": "Ereignisse", "pots": "Pflanzen",
        "none": "nicht gemessen", "no_alerts": "Keine Warnungen", "shot": "Shot", "shots": "Shots",
        "per_plant": "pro Pflanze", "total": "Gesamt", "runoff": "Abfluss", "target": "Ziel",
        "night_dryback": "Nacht-Dryback", "runoff_ec": "Abfluss-EC", "runoff_ph": "Abfluss-pH",
        "pore_ec": "Substrat-EC", "temp": "Temperatur", "humidity": "Luftfeuchte", "vpd": "VPD",
        "day": "Licht an", "night": "Nacht", "in_range": "der Lichtzeit im Ziel",
        "in_range_short": "im Ziel",
        "alert_one": "1 Warnung", "alert_many": "{n} Warnungen", "fill": "Füllung", "left": "Tankrest bei Licht aus",
        "partial": "Unvollständig: etwa {h} h ohne Daten.", "grow_day": "Grow-Tag {n}",
        "flower_day": "Blütetag {n}", "dryback_off": "Dryback bei Licht aus",
        "minutes": "min", "avg_hint": "Mittel, darunter min bis max. Ziel nur bei Licht an gewertet.", "plant": "Pflanze",
    },
}
_UNITS = {"temp": "°C", "humidity": "%", "vpd": "kPa"}


def _num(value: float, digits: int, lang: str) -> str:
    text = f"{value:.{digits}f}"
    return text.replace(".", ",") if lang == "de" else text


def _date(iso: str, lang: str) -> str:
    day = datetime.fromisoformat(iso)
    return day.strftime("%d.%m.%Y") if lang == "de" else day.strftime("%Y-%m-%d")


def _band(band: Any, digits: int, unit: str, lang: str) -> str:
    """`` (target 30–40 %)`` or an empty string."""
    if not band or band[0] is None or band[1] is None:
        return ""
    t = _TEXT[lang]
    return f" ({t['target']} {_num(band[0], digits, lang)}–{_num(band[1], digits, lang)} {unit})"


def _mean(values: list[Any]) -> float | None:
    nums = [float(v) for v in values if v is not None]
    return sum(nums) / len(nums) if nums else None


def push_message(report: dict[str, Any], grow: str, lang: str) -> tuple[str, str]:
    """Title and three lines: irrigation, root zone, climate with alerts."""
    t = _TEXT[lang]
    irr, root, climate = report["irrigation"], report["root"], report["climate"]

    if irr["shots"] is None:
        water = t["none"]
    else:
        water = (f"{irr['shots']} {t['shot'] if irr['shots'] == 1 else t['shots']}, "
                 f"{irr['ml_per_plant']} mL {t['per_plant']}")
        if irr["runoff_pct"] is not None:
            water += (f", {t['runoff']} {_num(irr['runoff_pct'], 1, lang)} %"
                      + _band(irr["runoff_target"], 0, "%", lang))

    parts = []
    if root["night_dryback"] is not None:
        parts.append(f"{t['night_dryback']} {_num(root['night_dryback'], 1, lang)} %"
                     + _band(root["dryback_target"], 0, "%", lang))
    ec = _mean([e["runoff_ec"] for e in root["runoff"]])
    if ec is not None:
        parts.append(f"{t['runoff_ec']} {_num(ec, 2, lang)}")
    elif root["pore_ec"] is not None:
        parts.append(f"{t['pore_ec']} {_num(root['pore_ec'], 2, lang)}")
    zone = ", ".join(parts) or t["none"]

    air = []
    vpd = climate["vpd"]
    if vpd and vpd["in_range_pct"] is not None:
        air.append(f"VPD {vpd['in_range_pct']} % {t['in_range']}")
    for metric, digits in (("temp", 1), ("humidity", 0)):
        stats = (climate[metric] or {}).get("day") or (climate[metric] or {}).get("night")
        if stats:
            air.append(f"{_num(stats['avg'], digits, lang)} {_UNITS[metric]}")
    count = len(report["alerts"])
    if count:
        air.append(t["alert_one"] if count == 1 else t["alert_many"].format(n=count))
    title = f"{grow}: {t['title']} {_date(report['date'], lang)}"
    return title, "\n".join((
        f"{t['irrigation']}: {water}",
        f"{t['root']}: {zone}",
        f"{t['climate']}: {', '.join(air) or t['none']}",
    ))


# -------------------------------------------------------------------- html #

def localized(
    kind: str, item: dict[str, Any], fallback: str, texts: dict[str, Any], lang: str
) -> str:
    """Alert or event in the user's language, else the stored English text.

    ``texts`` is the export of the panel translations (frontend/texts.json).
    """
    table = texts.get(lang) or {}
    template = (table.get(kind) or {}).get(item.get("key") or "")
    if not template:
        return fallback
    phases, locks = table.get("phases") or {}, table.get("lock_reasons") or {}
    params = dict(item.get("params") or {})
    for name in ("phase", "from", "to"):
        if isinstance(params.get(name), str):
            params[name] = phases.get(params[name], params[name])
    if isinstance(params.get("reasons"), list):
        params["reasons"] = ", ".join(locks.get(r, str(r)) for r in params["reasons"])
    if params.get("plant") is None:
        params["plant"] = params.get("name") or params.get("pot")
    if params.get("l") is None:
        params["l"] = params.get("added_l") or params.get("volume_l")
    if any(params.get(name) is None for name in _PLACEHOLDER.findall(template)):
        return fallback

    def value(match: re.Match[str]) -> str:
        raw = params[match.group(1)]
        text = f"{raw:g}" if isinstance(raw, float) else str(raw)
        return text.replace(".", ",") if lang == "de" and isinstance(raw, float) else text

    return _PLACEHOLDER.sub(value, template)


_CSS = """
:root{color-scheme:light dark;--bg:#f6f7f5;--card:#fff;--fg:#1d231f;--mute:#5d6860;--line:#dde2dd}
@media(prefers-color-scheme:dark){:root{--bg:#141815;--card:#1d231f;--fg:#e8ece8;--mute:#a3ada5;--line:#343c36}}
*{box-sizing:border-box}
body{margin:0;padding:24px 16px;background:var(--bg);color:var(--fg);font:16px/1.5 system-ui,sans-serif}
main{max-width:760px;margin:auto}
h1{font-size:1.5rem;margin:0}h2{font-size:1.05rem;margin:0 0 8px}
p{margin:4px 0}.mute{color:var(--mute)}
section{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:16px;margin-top:16px}
.scroll{overflow-x:auto}
table{width:100%;border-collapse:collapse}
th,td{padding:6px 12px 6px 0;text-align:left;border-top:1px solid var(--line);vertical-align:top}
tr:first-child>*{border-top:0}th{font-weight:500;color:var(--mute)}
small{color:var(--mute);white-space:nowrap}
@media(max-width:480px){body{font-size:14px;padding:16px 12px}section{padding:12px}th,td{padding-right:8px}}
"""


def _table(rows: list[tuple[str, ...]], head: bool = False) -> str:
    """Rows of plain text cells; every cell is escaped here. A second line is small."""
    out = []
    for i, row in enumerate(rows):
        cells = [
            f"<{tag}>{'<br><small>'.join(escape(x) for x in cell.split(chr(10), 1))}"
            f"{'</small>' if chr(10) in cell else ''}</{tag}>"
            for j, cell in enumerate(row)
            for tag in ("th" if j == 0 or (head and i == 0) else "td",)
        ]
        out.append(f"<tr>{''.join(cells)}</tr>")
    return f'<div class="scroll"><table>{"".join(out)}</table></div>'


def _clock(iso: str | None) -> str:
    return datetime.fromisoformat(iso).strftime("%H:%M") if iso else ""


def render_html(
    report: dict[str, Any], grow: str, lang: str, texts: dict[str, Any]
) -> str:
    """Self-contained HTML page (no scripts, no external files)."""
    t = _TEXT[lang]
    irr, root, climate = report["irrigation"], report["root"], report["climate"]

    def num(value: float | None, digits: int, unit: str = "") -> str:
        if value is None:
            return t["none"]
        return f"{_num(value, digits, lang)}\u00a0{unit}".rstrip()

    def section(title: str, body: str) -> str:
        return f"<section><h2>{escape(title)}</h2>{body}</section>"

    phases = (texts.get(lang) or {}).get("phases") or {}
    sub = [phases.get(report["phase"], report["phase"] or "")]
    if report["day_total"] is not None:
        sub.append(t["grow_day"].format(n=report["day_total"]))
    if report["flower_day"] is not None:
        sub.append(t["flower_day"].format(n=report["flower_day"]))

    title = f"{grow}: {t['title']} {_date(report['date'], lang)}"
    body = [
        f"<h1>{escape(title)}</h1>",
        f'<p class="mute">{escape(" · ".join(s for s in sub if s))}</p>',
    ]
    if report["partial"]:
        hours = _num(report["gap_min"] / 60.0, 0, lang)
        body.append(f"<p>{escape(t['partial'].format(h=hours))}</p>")

    body.append(section(t["irrigation"], _table([
        (t["shots"], num(irr["shots"], 0)),
        (t["per_plant"], num(irr["ml_per_plant"], 0, "mL")),
        (t["total"], num(irr["total_l"], 2, "L")),
        (t["runoff"], num(irr["runoff_pct"], 1, "%") + _band(irr["runoff_target"], 0, "%", lang)),
    ])))

    rows = [(t["night_dryback"],
             num(root["night_dryback"], 1, "%") + _band(root["dryback_target"], 0, "%", lang))]
    if root["pore_ec"] is not None:
        rows.append((t["pore_ec"], num(root["pore_ec"], 2)))
    for e in root["runoff"]:
        name = e.get("pot_name") or f"{t['plant']} {e.get('pot') or 1}"
        rows.append((f"{t['runoff']} {name}, {_clock(e['ts'])}",
                     f"EC {num(e['runoff_ec'], 2)}, pH {num(e['runoff_ph'], 2)}"))
    body.append(section(t["root"], _table(rows)))

    if report["pots"]:
        body.append(section(t["pots"], _table(
            [("", t["runoff"], t["dryback_off"])] + [
                (p["name"], num(p["runoff_pct"], 1, "%"), num(p["dryback_pct"], 1, "%"))
                for p in report["pots"]
            ], head=True)))

    def cell(stats: dict[str, float] | None, digits: int, unit: str) -> str:
        if not stats:
            return t["none"]
        return (f"{_num(stats['avg'], digits, lang)}\u00a0{unit}\n"
                f"{_num(stats['min'], digits, lang)}–{_num(stats['max'], digits, lang)}")

    rows = [("", t["day"], t["night"], t["target"])]
    for metric in CLIMATE_METRICS:
        entry = climate[metric] or {}
        digits, unit = (2 if metric == "vpd" else 1), _UNITS[metric]
        goal = "–"
        if entry.get("band"):
            goal = (f"{_num(entry['band'][0], digits, lang)}–"
                    f"{_num(entry['band'][1], digits, lang)}\u00a0{unit}")
            if entry.get("in_range_pct") is not None:
                goal += f"\n{entry['in_range_pct']} % {t['in_range_short']}"
        rows.append((t[metric], cell(entry.get("day"), digits, unit),
                     cell(entry.get("night"), digits, unit), goal))
    body.append(section(
        t["climate"],
        _table(rows, head=True) + f'<p class="mute">{escape(t["avg_hint"])}</p>'))

    rows = [("DLI", num(report["light"]["dli"], 1, "mol/m²")
             + _band(report["light"]["target"], 0, "mol/m²", lang)),
            (t["left"], num(report["tank"]["left_l"], 1, "L"))]
    rows += [(f"{t['fill']}, {_clock(f['ts'])}",
              f"{num(f['volume_l'], 1, 'L')}, EC {num(f['ec'], 2)}, pH {num(f['ph'], 2)}")
             for f in report["tank"]["fills"]]
    energy = num(report["energy"]["kwh"], 2, "kWh")
    if report["energy"]["eur"] is not None:
        energy += f", {_num(report['energy']['eur'], 2, lang)} €"
    rows.append((t["energy"], energy))
    body.append(section(f"{t['light']}, {t['tank']}, {t['energy']}", _table(rows)))

    if report["alerts"]:
        body.append(section(t["alerts"], _table([
            (_clock(a["first"]), localized("alert_text", a, a.get("message") or "", texts, lang),
             f"{a['minutes']} {t['minutes']}") for a in report["alerts"]
        ])))
    else:
        body.append(section(t["alerts"], f"<p>{escape(t['no_alerts'])}</p>"))
    if report["events"]:
        body.append(section(t["events"], _table([
            (_clock(e.get("ts")), localized("events", e, e.get("text") or "", texts, lang))
            for e in report["events"]
        ])))
    return (
        f'<!DOCTYPE html><html lang="{lang}"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1">'
        f"<title>{escape(title)}</title><style>{_CSS}</style></head>"
        f"<body><main>{''.join(body)}</main></body></html>"
    )


def write_pending(
    reports: list[dict[str, Any]], write: Callable[[str, str], None], render: Callable[[dict[str, Any]], str]
) -> list[str]:
    """Write every report without a file yet; returns the dates that worked.

    After an outage of the network storage the missing files follow with the
    next report. Stops at the first error: the storage is still away.
    """
    done: list[str] = []
    for report in reports:
        if report.get("saved"):
            continue
        try:
            write(f"{report['date']}.html", render(report))
        except OSError:
            break
        done.append(report["date"])
    return done
