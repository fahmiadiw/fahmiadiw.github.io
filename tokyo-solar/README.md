# Tokyo solar curtailment, May 2024-2026

TEPCO Power Grid publishes Tokyo-area electricity supply and demand every 30 minutes.
Its solar column shows output **after** curtailment, so it stopped being comparable over
time once curtailment began in the Tokyo area in March 2026.

## Findings (May only)

| | 2024 | 2025 | 2026 |
|---|---|---|---|
| Solar delivered, GWh | 2,454 | 2,104 | 2,784 |
| Solar curtailed, GWh | 0 | 0 | 166 |
| Curtailment rate | 0% | 0% | 5.6% |

- Delivered solar rose 32.4% from May 2025 to May 2026; available solar rose 40.2%.
- All nine curtailed days were weekends or holidays.
- Adding every supply column, including curtailment, overstates supply by up to 6,333 MW.

## Run it

1. Download the May 2024, 2025 and 2026 CSV files from
   https://www.tepco.co.jp/forecast/html/area_jukyu-j.html into `data/`.
2. `pip install pandas numpy`
3. `python analysis.py` prints the results and writes `results.json`.

`index.html` is the interactive case study.

### Regional capacity

Download tables A and B (2026年3月末) from https://www.fit-portal.go.jp/PublicInfoSummary, then
`pip install openpyxl` and `python regions.py A_pref202603.xlsx B_city202603.xlsx`.
Eastern Shizuoka is the sum of the 20 municipalities TEPCO serves. Tokyo leaves out the islands.
Capacity covers systems registered under the feed-in schemes only.

## Limits

Three Mays, not full years. Weather is not controlled for. TEPCO says generation includes
estimates and past values may be revised without notice (files downloaded 16 December 2026).
A test for hidden rooftop solar gave the opposite sign to the one expected, so no estimate is made.
