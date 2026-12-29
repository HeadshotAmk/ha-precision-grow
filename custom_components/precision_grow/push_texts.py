"""Warning push texts (en/de) for Precision Grow: pure, no Home Assistant imports.

The language comes from phase_flow.lang_of. Alert bodies are translated with the
panel translations (frontend/texts.json), see coordinator._maybe_escalate_alerts.

Loaded and tested standalone (tests/test_push_texts.py).
"""
from __future__ import annotations

from typing import Any

FALLBACK_LANG = "en"

_T: dict[str, dict[str, str]] = {
    "en": {
        "pump_blocked_title": "{grow}: irrigation locked",
        "pump_blocked": "Pump start blocked ({reasons}). Check the irrigation safety settings.",
        "pump_blocked_reason": "irrigation locked",
        "pump_forced_off_title": "{grow}: pump forced off",
        "pump_forced_off": "Pump exceeded the max shot duration and was forced off "
                           "(irrigation safety watchdog).",
        "alert_critical": "CRITICAL",
        "alert_warning": "WARNING",
        "alert_info": "INFO",
        "alerts_critical_title": "{grow}: critical alerts ({n})",
        "alerts_warning_title": "{grow}: warning alerts ({n})",
        "all_clear_title": "{grow}: alerts resolved",
        "all_clear": "All clear — no active alerts.",
        "flush_check_title": "{grow}: measure the runoff after the flush",
        "flush_check": "Yesterday the pots were flushed. Measure the runoff of today and log it: "
                       "this value counts for the steering.",
        "flush_wait_tank_title": "{grow}: put the pump back into the tank",
        "flush_wait_tank": "The flush is over. Put the pump back into the tank and confirm it in "
                           "the panel. Measure the last runoff and log it, too. "
                           "The plants get no water until then.",
        "flush_wait_pump_title": "{grow}: flush waits for the pump",
        "flush_wait_pump": "Put the pump into the flush solution and confirm it in the panel, "
                           "or cancel the flush. The plants get no water until then.",
        "repot_title": "{grow}: finish the repotting",
        "repot": "Repotting is still open. The plants get no water until you finish it "
                 "in the panel.",
        "bucket_title": "{grow}: runoff bucket {pct} %",
        "bucket_full_title": "{grow}: runoff bucket full",
        "bucket_high": "The runoff bucket is about {pct} % full. Empty it soon. "
                       "Then press \"Bucket emptied\".",
        "bucket_critical": "The runoff bucket is about {pct} % full. Empty it now: from "
                           "{full} % on only emergency shots run. Then press \"Bucket emptied\".",
        "bucket_full": "The runoff bucket is full: only emergency shots run until it is emptied. "
                       "Then press \"Bucket emptied\".",
        "work_ended_title": "{grow}: irrigation goes on",
        "work_ended": "Plant work was not ended: irrigation goes on by itself after 2 hours "
                      "without movement on the scales.",
    },
    "de": {
        "pump_blocked_title": "{grow}: Bewässerung gesperrt",
        "pump_blocked": "Pumpenstart blockiert ({reasons}). Prüf die Sicherheitseinstellungen "
                        "der Bewässerung.",
        "pump_blocked_reason": "Bewässerung gesperrt",
        "pump_forced_off_title": "{grow}: Pumpe abgeschaltet",
        "pump_forced_off": "Die Pumpe lief länger als die maximale Shot-Dauer. Die "
                           "Sicherheitsabschaltung hat sie ausgeschaltet.",
        "alert_critical": "KRITISCH",
        "alert_warning": "WARNUNG",
        "alert_info": "HINWEIS",
        "alerts_critical_title": "{grow}: kritische Warnungen ({n})",
        "alerts_warning_title": "{grow}: Warnungen ({n})",
        "all_clear_title": "{grow}: Entwarnung",
        "all_clear": "Entwarnung: keine aktiven Warnungen mehr.",
        "flush_check_title": "{grow}: Abfluss nach dem Spülen messen",
        "flush_check": "Gestern wurden die Töpfe gespült. Miss heute den Abfluss und trag ihn "
                       "ein: Dieser Wert zählt für die Steuerung.",
        "flush_wait_tank_title": "{grow}: Pumpe zurück in den Tank stellen",
        "flush_wait_tank": "Das Spülen ist beendet. Stell die Pumpe zurück in den Tank und "
                           "bestätige das im Panel. Bis dahin bekommen die Pflanzen kein Wasser. "
                           "Miss auch den letzten Abfluss und trag ihn ein.",
        "flush_wait_pump_title": "{grow}: Spülen wartet auf die Pumpe",
        "flush_wait_pump": "Stell die Pumpe in die Spül-Nährlösung und bestätige das im Panel, "
                           "oder brich das Spülen ab. Bis dahin bekommen die Pflanzen "
                           "kein Wasser.",
        "repot_title": "{grow}: Umtopfen beenden",
        "repot": "Das Umtopfen ist noch offen. Die Pflanzen bekommen kein Wasser, bis du im "
                 "Panel „Umtopfen fertig“ drückst.",
        "bucket_title": "{grow}: Abflusseimer {pct} %",
        "bucket_full_title": "{grow}: Abflusseimer voll",
        "bucket_high": "Der Abflusseimer ist etwa {pct} % voll. Leere ihn bald. "
                       "Drück danach „Eimer geleert“.",
        "bucket_critical": "Der Abflusseimer ist etwa {pct} % voll. Leere ihn jetzt: Ab {full} % "
                           "laufen nur noch Notfall-Shots. Drück danach „Eimer geleert“.",
        "bucket_full": "Der Abflusseimer ist voll: Bis er geleert ist, laufen nur noch "
                       "Notfall-Shots. Drück danach „Eimer geleert“.",
        "work_ended_title": "{grow}: Bewässerung läuft wieder",
        "work_ended": "Die Pflanzenarbeit wurde nicht beendet: Nach 2 Stunden ohne Bewegung auf "
                      "den Waagen läuft die Bewässerung von selbst weiter.",
    },
}


def text(key: str, lang: str, **params: Any) -> str:
    """Text ``key`` in ``lang`` (else English) with the placeholders filled in."""
    table = _T.get(lang) or _T[FALLBACK_LANG]
    return table[key].format(**params)
