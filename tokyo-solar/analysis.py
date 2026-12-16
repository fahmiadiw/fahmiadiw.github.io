"""Solar curtailment in TEPCO's Tokyo-area supply-demand data, May 2024-2026.

Usage: put the three monthly CSVs in ./data, then run:  python analysis.py
Source: https://www.tepco.co.jp/forecast/html/area_jukyu-j.html
Values are average MW over each 30 minutes, so energy (MWh) = MW * 0.5.
"""
import glob, json, sys
import numpy as np
import pandas as pd

COLS = ["date", "time", "demand", "nuclear", "lng", "coal", "oil", "other_thermal",
        "hydro", "geothermal", "biomass", "solar", "solar_curtailed", "wind",
        "wind_curtailed", "pumped", "battery", "interconnection", "other", "total"]
# Golden Week holidays, incl. the substitute holiday on 6 May in all three years
HOLIDAYS = {f"{y}-05-{d:02d}" for y in (2024, 2025, 2026) for d in (3, 4, 5, 6)}


def load(folder):
    files = sorted(glob.glob(f"{folder}/*eria_jukyu_20*_03.csv"))
    if not files:
        raise SystemExit(f"No TEPCO CSV files found in {folder}")
    df = pd.concat([pd.read_csv(f, skiprows=1, names=COLS, header=0) for f in files],
                   ignore_index=True)
    df["ts"] = pd.to_datetime(df["date"] + " " + df["time"], format="%Y/%m/%d %H:%M")
    df = df.sort_values("ts").reset_index(drop=True)
    df["year"], df["day"] = df.ts.dt.year, df.ts.dt.strftime("%Y-%m-%d")
    df["hour"] = df.ts.dt.hour + df.ts.dt.minute / 60
    df["workday"] = (df.ts.dt.dayofweek < 5) & ~df.day.isin(HOLIDAYS)
    df["solar_available"] = df.solar + df.solar_curtailed
    return df


def quality(df):
    """Completeness, plus whether supply columns add up with and without curtailment."""
    out = {}
    for y, g in df.groupby("year"):
        full = pd.date_range(f"{y}-05-01", f"{y}-05-31 23:30", freq="30min")
        every = g[COLS[3:19]].sum(axis=1)
        delivered = every - g.solar_curtailed - g.wind_curtailed
        out[int(y)] = dict(rows=len(g), missing=len(full.difference(g.ts)),
            duplicates=int(g.ts.duplicated().sum()), nulls=int(g[COLS].isna().sum().sum()),
            max_gap_demand_total=int((g.demand - g.total).abs().max()),
            max_gap_all_columns=int((every - g.total).abs().max()),
            max_gap_without_curtailment=int((delivered - g.total).abs().max()))
    return out


def hidden_solar_test(df):
    """Half-hour change in demand per MW change in solar, 09:00-15:00.

    Removes the average change for each time slot, day type and year; errors are
    clustered by day. Hidden rooftop solar should give a NEGATIVE slope.
    """
    d = df.copy()
    d["dy"], d["dx"] = d.groupby("day").demand.diff(), d.groupby("day").solar.diff()
    # curtailment changes solar output without any change in sunshine: leave it out
    d = d[(d.hour >= 9) & (d.hour < 15) & (d.solar_curtailed == 0)]
    k = [d.hour, d.workday, d.year]
    x, y = d.dx - d.groupby(k).dx.transform("mean"), d.dy - d.groupby(k).dy.transform("mean")
    slope = (x * y).sum() / (x ** 2).sum()
    score = (x * (y - slope * x)).groupby(d.day).sum()
    n = len(score)
    se = np.sqrt((score ** 2).sum() * n / (n - 1)) / (x ** 2).sum()
    return dict(slope=round(slope, 3), se=round(se, 3), half_hours=len(d), days=n)


if __name__ == "__main__":
    df = load(sys.argv[1] if len(sys.argv) > 1 else "data")
    gwh = df.groupby("year")[["demand", "solar", "solar_curtailed", "wind_curtailed",
                              "solar_available"]].sum() / 2000
    gwh["curtailment_rate_pct"] = 100 * gwh.solar_curtailed / gwh.solar_available
    daily = df[df.year == 2026].groupby("day").agg(solar=("solar", "sum"),
        curtailed=("solar_curtailed", "sum"), workday=("workday", "first"))
    daily[["solar", "curtailed"]] /= 2000
    daily["rate_pct"] = 100 * daily.curtailed / (daily.solar + daily.curtailed)
    peak = df.loc[df.solar_curtailed.idxmax()]
    res = dict(quality=quality(df), monthly_gwh=gwh.round(2).to_dict("index"),
        curtailed_days=daily[daily.curtailed > 0].round(2).reset_index().to_dict("records"),
        peak=dict(time=str(peak.ts), curtailed_mw=int(peak.solar_curtailed),
                  share_pct=round(100 * peak.solar_curtailed / peak.solar_available, 1)),
        growth_pct={f"{a}-2026": {c: round(100 * (gwh.loc[2026, c] / gwh.loc[a, c] - 1), 1)
                    for c in ("solar", "solar_available")} for a in (2024, 2025)},
        hidden_solar_test=hidden_solar_test(df))
    print(json.dumps(res, indent=2, default=lambda o: o.item()))
    json.dump(res, open("results.json", "w"), indent=2, default=lambda o: o.item())
