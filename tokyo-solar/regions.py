"""Installed solar capacity by region of TEPCO's supply area (METI, end of March 2026).

Usage: python regions.py A_pref202603.xlsx B_city202603.xlsx
Source: https://www.fit-portal.go.jp/PublicInfoSummary (kW, installed capacity)
Newly certified and transferred systems are added together. Eastern Shizuoka is the sum of
the 20 municipalities on TEPCO's service list. Tokyo leaves out the island municipalities.
"""
import json, sys
import openpyxl

PREFS = {"栃木県": "Tochigi", "群馬県": "Gunma", "茨城県": "Ibaraki", "埼玉県": "Saitama",
         "千葉県": "Chiba", "東京都": "Tokyo", "神奈川県": "Kanagawa", "山梨県": "Yamanashi"}
EAST = ["熱海市", "伊豆市", "伊豆の国市", "伊東市", "賀茂郡河津町", "賀茂郡西伊豆町", "賀茂郡東伊豆町",
        "賀茂郡松崎町", "賀茂郡南伊豆町", "御殿場市", "下田市", "裾野市", "駿東郡小山町", "駿東郡清水町",
        "駿東郡長泉町", "田方郡函南町", "沼津市", "富士市", "富士宮市", "三島市"]
ISLANDS = ["大島町", "利島村", "新島村", "神津島村", "三宅島三宅村", "三宅村", "御蔵島村", "八丈島八丈町",
           "八丈町", "青ヶ島村", "小笠原村"]


def table(path):
    """{place: (under 10 kW, 10 kW and over)} in kW, new + transferred."""
    book = openpyxl.load_workbook(path, data_only=True)
    out = {}
    for sheet in book:
        title = str(sheet["A1"].value)
        if "導入容量" not in title:
            continue
        large = 3 if "新規認定分" in title else 2      # column of 10 kW and over
        assert sheet.cell(4, 2).value == "10kW未満" and sheet.cell(4, large + 1).value == "10kW以上"
        for r in sheet.iter_rows(min_row=6, values_only=True):
            if r[0]:
                a, b = out.get(r[0], (0, 0))
                out[r[0]] = (a + (r[1] or 0), b + (r[large] or 0))
    return out


def add(rows):
    rows = list(rows)
    return tuple(sum(r[i] for r in rows) for i in (0, 1))


if __name__ == "__main__":
    pref, city = table(sys.argv[1]), table(sys.argv[2])
    for p in list(PREFS) + ["静岡県", "合計"]:                # the two tables must agree
        both = city[p] if p == "合計" else add(v for k, v in city.items() if k.startswith(p))
        assert all(abs(x - y) < 1 for x, y in zip(both, pref[p])), p
    region = {en: pref[jp] for jp, en in PREFS.items()}
    isl = add(v for k, v in city.items() if k.startswith("東京都") and k[3:] in ISLANDS)
    region["Tokyo"] = tuple(a - b for a, b in zip(region["Tokyo"], isl))
    missing = [m for m in EAST if "静岡県" + m not in city]
    assert not missing, missing
    region["Eastern Shizuoka"] = add(city["静岡県" + m] for m in EAST)
    out = {k: dict(small_mw=round(a / 1000, 1), large_mw=round(b / 1000, 1)) for k, (a, b) in region.items()}
    json.dump(out, open("regions.json", "w"), indent=1)
    print(json.dumps(out, indent=1))
    print("Tokyo islands left out, kW:", isl, [k for k in city if k.startswith("東京都") and k[3:] in ISLANDS])
    print("Municipality unknown, kW:", {p: city.get(p + "市町村不明") for p in ("東京都", "静岡県")})
    print("Shizuoka whole, kW:", pref["静岡県"])
