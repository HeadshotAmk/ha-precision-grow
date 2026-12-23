"""What the scale says about a pot (potweight.py) without a Home Assistant install."""
from __future__ import annotations

import importlib.util
import json
import random
import sys
from pathlib import Path

import pytest

_PKG = Path(__file__).parents[1] / "custom_components" / "precision_grow"
_spec = importlib.util.spec_from_file_location("pg_potweight", _PKG / "potweight.py")
pw = importlib.util.module_from_spec(_spec)
sys.modules[_spec.name] = pw
_spec.loader.exec_module(pw)

DRY, FC, SUB = 900.0, 2700.0, 3000.0


# --------------------------------------------------------------------------- #
# On the scale, off the scale, cut
# --------------------------------------------------------------------------- #
class Scale:
    """30 s readings of one pot losing 100 g/h, with +-4 g noise."""

    def __init__(self, weight=2600.0, seed=1):
        self.t, self.w, self.st, self.rnd = 0.0, weight, {}, random.Random(seed)

    def run(self, minutes, weight=None, hold=False, noise=4.0):
        out = []
        for _ in range(int(minutes * 2)):
            self.t += 30
            self.w -= 100 / 120
            raw = (self.w if weight is None else weight) + self.rnd.uniform(-noise, noise)
            out.append(pw.track(self.st, raw, self.t, DRY, SUB, 100.0, hold))
        return out


def cuts(out):
    return [o["cut"] for o in out if o["cut"]]


def test_drying_pot_is_never_a_cut():
    s = Scale()
    assert not cuts(s.run(15 * 60)) and s.st.get("off_since") is None


@pytest.mark.parametrize("grams", [60, 250, 400])
def test_cut_on_the_scale(grams):
    s = Scale()
    s.run(30)
    s.w -= grams
    out = s.run(15)
    assert cuts(out) == [pytest.approx(grams, abs=12)]
    assert not cuts(s.run(60))


def test_loss_after_a_shot_is_runoff_not_a_cut():
    s = Scale()
    s.run(30)
    s.w -= 90
    assert not cuts(s.run(20, hold=True)) and not cuts(s.run(60))


def test_pot_taken_out_cut_and_put_back():
    s = Scale()
    s.run(30)
    away = s.run(60, weight=180)  # only the saucer is left
    assert not any(o["on_scale"] for o in away)
    s.w -= 200
    back = s.run(10)
    # quiet for three minutes before the weight is used again
    first = next(i for i, o in enumerate(back) if o["on_scale"])
    assert 5 <= first <= 8 and back[first]["moved"]
    assert cuts(back) == [pytest.approx(200, abs=15)]


def test_pot_put_back_unchanged():
    s = Scale()
    s.run(30)
    s.run(20, weight=180)
    back = s.run(10)
    assert not cuts(back) and any(o["moved"] for o in back)


def test_tracker_state_survives_a_restart():
    s = Scale()
    s.run(30)
    s.run(20, weight=180)
    s.st = json.loads(json.dumps(s.st))
    s.w -= 150
    assert cuts(s.run(10)) == [pytest.approx(150, abs=15)]


# --------------------------------------------------------------------------- #
# Full pot
# --------------------------------------------------------------------------- #
def fill(ps, day, start, full, shots=20, shot=90.0, works=1.0, loss=100.0, t0=0.0):
    """P1: a shot every 20 min; water above ``full`` runs off. Returns (result, shots, net)."""
    net, t = start, t0
    for n in range(1, shots + 1):
        w0 = net
        net = min(full, net + shot * works)
        w1 = net - loss * 4 / 60
        pw.add_shot(ps, day, {"ml": shot, "t0": t, "w0": w0, "t1": t + 240, "w1": w1})
        t += 1200
        net -= loss * 20 / 60
        res = pw.check_full(ps, day, net, t, FC, SUB, loss)
        if res:
            return res, n, net
    return None, shots, net


def test_full_pot_is_found_and_weighs_the_plant():
    ps = {}
    res, n, _ = fill(ps, "2026-12-21", 2100.0, FC + 120)  # the plant gained 120 g
    assert res == "full" and n < 16
    change = pw.learn_plant(ps, "2026-12-21", ps["shots"]["items"][-1]["w_full"], FC)
    assert change == pytest.approx(120, abs=15) and ps["plant_g"] == pytest.approx(120, abs=15)


@pytest.mark.parametrize("flow", [0.7, 1.3])
def test_full_pot_with_a_wrong_flow(flow):
    ps = {}
    res, _, net = fill(ps, "d", 2000.0, FC, works=flow, shots=40)
    assert res == "full" and net > FC - 60


@pytest.mark.parametrize("loss", [30.0, 180.0])
def test_full_pot_with_little_and_much_thirst(loss):
    ps = {}
    shot = max(90.0, 60 + loss / 3)
    res, _, net = fill(ps, "d", 2000.0, FC, loss=loss, shot=shot, shots=40)
    assert res == "full" and net > FC - 80


def test_missing_water_is_not_a_full_pot():
    ps = {}
    assert fill(ps, "2026-12-20", 2100.0, FC)[0] == "full"  # normal day: gain is known
    res, n, _ = fill(ps, "2026-12-21", 2100.0, FC, works=0.0, t0=86400.0)
    assert res == "missing" and n == 2
    assert not any(s.get("full") for s in ps["shots"]["items"])


def test_small_shots_are_not_judged():
    ps = {}
    assert fill(ps, "d", 2690.0, FC, shot=20.0, shots=5)[0] is None


def test_growth_counts_at_once_a_jump_waits():
    ps = {}
    for i, g in enumerate((0, 25, 50)):
        pw.learn_plant(ps, f"2026-12-1{i}", FC + g - ps.get("plant_g", 0), FC)
    assert ps["plant_g"] == 50
    pw.learn_plant(ps, "2026-12-13", FC - 150 - ps["plant_g"], FC)  # one odd day
    assert ps["plant_g"] >= 25
    ps["recheck"] = True  # the pot was handled: believe the next full pot
    pw.learn_plant(ps, "2026-12-14", FC - 100 - ps["plant_g"], FC)
    assert ps["plant_g"] == -100 and "recheck" not in ps


def test_cut_never_makes_the_plant_negative():
    ps = {"plant_g": 120.0, "full_log": [{"date": "d", "g": 118.0}]}
    assert pw.apply_cut(ps, 80) == -80 and ps["plant_g"] == 40
    assert ps["full_log"][0]["g"] == 38
    assert pw.apply_cut(ps, 200) == -40 and ps["plant_g"] == 0


def test_stored_net_weights_move_with_the_plant():
    ps = {"w_peak": 2650.0, "w_peak_target": None, "w_sat": 2750.0,
          "shots": {"day": "d", "items": [{"ml": 90, "w0": 2500.0, "w1": 2590.0}]}}
    pw.shift_net(ps, 30.0)
    assert ps["w_peak"] == 2620 and ps["w_sat"] == 2720 and ps["w_peak_target"] is None
    assert ps["shots"]["items"][0]["w0"] == 2470


# --------------------------------------------------------------------------- #
# Two scales
# --------------------------------------------------------------------------- #
def _pots(a, b, gain=(1.0, 1.0)):
    days = ("2026-12-19", "2026-12-20", "2026-12-21")
    return [
        {"name": n, "gain_ref": g, "p3_log": [{"date": d, "v": v} for d, v in zip(days, vals)]}
        for n, vals, g in (("A", a, gain[0]), ("B", b, gain[1]))
    ]


@pytest.mark.parametrize("a,b,gain,cause", [
    ((45, 48, 50), (40, 38, 39), (1, 1), None),          # close together
    ((45, 60, 50), (40, 38, 42), (1, 1), None),          # only one day
    ((45, 60, 62), (40, 38, 39), (1, 1.05), "thirst"),
    ((45, 60, 62), (40, 38, 39), (0.7, 1.0), "dripper"),
    ((45, 60, 39), (40, 38, 62), (1, 1), None),          # not always the same pot
])
def test_pots_apart(a, b, gain, cause):
    res = pw.pots_apart(_pots(a, b, gain))
    assert (res["cause"] if res else None) == cause
    if res:
        assert res["dry"] == "A" and res["wet"] == "B"


def test_single_pot_is_never_apart():
    assert pw.pots_apart(_pots((45, 60, 62), (0, 0, 0))[:1]) is None


def test_dry_pot_without_water_is_never_full():
    # The hose comes off at noon: the morning shots arrived, the last one did not
    ps = {"gain_ref": 0.95}
    net = fill(ps, "d", FC - 900, FC, shots=3)[2]
    pw.add_shot(ps, "d", {"ml": 90.0, "t0": 4000, "w0": net, "off": net + 2, "t1": 4240, "w1": net - 5})
    assert pw.check_full(ps, "d", net - 30, 5200, FC, SUB, 100.0) == "missing"


def test_half_empty_pot_is_not_full_when_the_plant_drinks_fast():
    ps = {"gain_ref": 0.95}
    net = fill(ps, "d", FC - 900, FC, shots=3)[2]
    pw.add_shot(ps, "d", {"ml": 90.0, "t0": 4000, "w0": net, "off": net + 80, "t1": 4240, "w1": net + 40})
    assert pw.check_full(ps, "d", net - 30, 5200, FC, SUB, 100.0) is None
