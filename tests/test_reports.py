"""Daily report (reports.py) without a Home Assistant install."""
from __future__ import annotations

import importlib.util
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

_PKG = Path(__file__).parents[1] / "custom_components" / "precision_grow"
_spec = importlib.util.spec_from_file_location("pg_reports", _PKG / "reports.py")
reports = importlib.util.module_from_spec(_spec)
sys.modules[_spec.name] = reports
_spec.loader.exec_module(reports)

TZ = timezone(timedelta(hours=1))
NIGHT_ON = datetime(2026, 12, 23, 18, 0, tzinfo=TZ)   # lights on over midnight
NIGHT_OFF = NIGHT_ON + timedelta(hours=12)
AIR = {"temp": 24.0, "humidity": 60.0, "vpd": 1.2}
BANDS = {"temp": (23, 26), "humidity": (55, 65), "vpd": (1.0, 1.4)}


def _collector(start=NIGHT_OFF - timedelta(days=1), end=NIGHT_OFF, kwh=10.0):
    return reports.new_collector("2026-12-23", start, end, kwh, first=False)


def _build(col, state=None, closed=NIGHT_OFF, **kw):
    args = {"plants": 4, "has_pump": True, "kwh": 12.5, "price": 0.3, **kw}
    return reports.build_report(col, closed, state or {}, **args)


def test_window_with_lights_over_midnight():
    # 02:00 is still the plant day of the evening before
    now = datetime(2026, 12, 24, 2, 0, tzinfo=TZ)
    assert reports.report_window(now, NIGHT_ON, NIGHT_OFF) == ("2026-12-23", NIGHT_OFF)
    # after lights-off the next report is running
    key, end = reports.report_window(NIGHT_OFF, NIGHT_ON, NIGHT_OFF)
    assert key == "2026-12-24" and end == NIGHT_OFF + timedelta(days=1)


def test_due_only_after_lights_off():
    col = _collector()
    assert not reports.is_due(col, "2026-12-23", NIGHT_OFF - timedelta(seconds=30))
    assert reports.is_due(col, "2026-12-24", NIGHT_OFF)
    # lights-on moved back during the day: no early report
    assert not reports.is_due(col, "2026-12-22", NIGHT_ON)


def test_climate_split_and_share_in_range():
    col = _collector()
    now = datetime.fromisoformat(col["start"])
    for i in range(1, 41):
        light = i > 20
        temp = 20.0 if not light else (24.0 if i <= 35 else 28.0)
        reports.sample(col, now + timedelta(minutes=i), light, {**AIR, "temp": temp}, BANDS, [])
    temp = _build(col)["climate"]["temp"]
    assert temp["night"] == {"min": 20.0, "avg": 20.0, "max": 20.0}
    assert temp["day"] == {"min": 24.0, "avg": 25.0, "max": 28.0}
    assert temp["in_range_pct"] == 75


def test_missing_values_stay_none():
    rep = _build(_collector(kwh=None), has_pump=False, kwh=None)
    assert rep["irrigation"]["shots"] is None and rep["irrigation"]["ml_per_plant"] is None
    assert rep["climate"] == {"temp": None, "humidity": None, "vpd": None}
    assert rep["energy"] == {"kwh": None, "eur": None}
    _, message = reports.push_message(rep, "Zelt", "de")
    assert message.splitlines() == [
        "Bewässerung: nicht gemessen", "Wurzelzone: nicht gemessen", "Klima: nicht gemessen",
    ]
    page = reports.render_html(rep, "Zelt", "de", {})
    assert "nicht gemessen" in page and "None" not in page


def test_pump_without_shot_is_a_real_zero():
    assert _build(_collector())["irrigation"]["shots"] == 0


def test_logs_are_cut_to_the_report():
    def at(hours):
        return (NIGHT_OFF - timedelta(hours=hours)).isoformat()
    state = {
        "shot_log": [{"ts": at(25), "ml": 500, "kind": "p1"}, {"ts": at(10), "ml": 100, "kind": "p1"},
                     {"ts": at(3), "ml": 150, "kind": "p2"}, {"ts": None, "ml": 9}],
        "p3_history": [{"date": "2026-12-22", "dryback": 9}, {"date": "2026-12-23", "dryback": 35.04}],
        "runoff_log": [{"ts": at(30), "runoff_ec": 9}, {"ts": at(2), "runoff_ec": 2.4, "runoff_ph": 6.0}],
        "diary": {"2026-12-24": {"events": [{"ts": at(1), "text": "b"}]},
                  "2026-12-23": {"events": [{"ts": at(8), "text": "a"}]}},
    }
    rep = _build(_collector(), state)
    assert rep["irrigation"]["shots"] == 2
    assert rep["irrigation"]["ml_per_plant"] == 250 and rep["irrigation"]["total_l"] == 1.0
    assert rep["root"]["night_dryback"] == 35.0
    assert [e["runoff_ec"] for e in rep["root"]["runoff"]] == [2.4]
    assert [e["text"] for e in rep["events"]] == ["a", "b"]
    assert rep["energy"] == {"kwh": 2.5, "eur": 0.75}


def test_gaps_mark_the_report_as_partial():
    col = _collector()
    start = datetime.fromisoformat(col["start"])
    reports.sample(col, start + timedelta(hours=3), False, AIR, BANDS, [])
    rep = _build(col)
    assert rep["partial"] and rep["gap_min"] == 180 + 21 * 60  # and nothing since then
    late = reports.new_collector("2026-12-23", NIGHT_OFF - timedelta(hours=4), NIGHT_OFF, None, first=True)
    assert late["gap_min"] == 20 * 60


def test_alerts_collect_minutes_per_pot():
    col = _collector()
    now = datetime.fromisoformat(col["start"])
    warn = {"key": "scale_missing", "severity": "warning", "message": "m", "params": {"pot": "A"}}
    other = {**warn, "severity": "critical", "params": {"pot": "B"}}
    info = {"key": "x", "severity": "info", "message": "i"}
    for i in range(1, 6):
        reports.sample(col, now + timedelta(minutes=i), True, AIR, BANDS, [warn, other, info])
    alerts = _build(col)["alerts"]
    assert [(a["params"]["pot"], a["minutes"]) for a in alerts] == [("B", 5), ("A", 5)]


def test_push_has_three_lines():
    col = _collector()
    col["last"] = {"runoff_pct": 12.34, "runoff_target": [8, 16], "dryback_target": [30, 40]}
    reports.sample(col, datetime.fromisoformat(col["start"]) + timedelta(minutes=5), True, AIR, BANDS, [])
    state = {"shot_log": [{"ts": NIGHT_ON.isoformat(), "ml": 90}],
             "p3_history": [{"date": "2026-12-23", "dryback": 35}]}
    title, message = reports.push_message(_build(col, state), "Zelt", "de")
    assert title == "Zelt: Tagesbericht 23.12.2026"
    assert message.splitlines() == [
        "Bewässerung: 1 Shot, 90 mL pro Pflanze, Abfluss 12,3 % (Ziel 8–16 %)",
        "Wurzelzone: Nacht-Dryback 35,0 % (Ziel 30–40 %)",
        "Klima: VPD 100 % der Lichtzeit im Ziel, 24,0 °C, 60 %",
    ]


def test_html_escapes_names_and_translates():
    col = _collector()
    col["last"] = {"pots": [{"name": "<b>x</b>", "runoff_pct": None, "dryback_pct": 5}]}
    state = {"diary": {"d": {"events": [
        {"ts": NIGHT_ON.isoformat(), "text": "Tank", "key": "tank_fill", "params": {"volume_l": 10.5, "ec": 2.0}},
        {"ts": NIGHT_ON.isoformat(), "text": "fallback <i>", "key": "tank_fill", "params": {}},
    ]}}}
    texts = {"de": {"events": {"tank_fill": "Tankfüllung {l} L: EC {ec}"}}}
    page = reports.render_html(_build(col, state), "<script>", "de", texts)
    assert "<script>" not in page and "<b>x" not in page and "<i>" not in page
    assert "Tankfüllung 10,5 L: EC 2" in page and "fallback &lt;i&gt;" in page


def test_add_report_replaces_sorts_and_prunes(monkeypatch):
    monkeypatch.setattr(reports, "REPORTS_MAX", 2)
    items = [{"date": "2026-12-20"}, {"date": "2026-12-22", "n": 1}]
    reports.add_report(items, {"date": "2026-12-22", "n": 2})
    reports.add_report(items, {"date": "2026-12-21"})
    assert items == [{"date": "2026-12-21"}, {"date": "2026-12-22", "n": 2}]


def test_storage_outage_is_made_up_later():
    items = [{"date": "a", "saved": True}, {"date": "b"}, {"date": "c"}]
    files = {}

    def broken(name, page):
        raise OSError("read-only")

    assert reports.write_pending(items, broken, lambda r: "x") == []
    assert reports.write_pending(items, files.__setitem__, lambda r: "x") == ["b", "c"]
    assert set(files) == {"b.html", "c.html"}
