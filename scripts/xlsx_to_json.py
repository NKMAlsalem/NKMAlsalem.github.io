"""Export each workbook in public/docs to a JSON file the site's sheet viewer reads.

usage: python3 scripts/xlsx_to_json.py [public/docs/NAME.xlsx ...]   (default: every .xlsx without a .json)

LibreOffice recalculates the workbook first so formula cells carry values. Static fills, bold
text and simple conditional-formatting rules (equal / between / at least) are kept; charts are not.
Numbers on right-to-left sheets are shown with Arabic-Indic digits, as in the workbooks themselves.
"""
import datetime, glob, json, os, shutil, subprocess, sys, tempfile
import openpyxl

AR = str.maketrans("0123456789", "٠١٢٣٤٥٦٧٨٩")
DOCS = os.path.join(os.path.dirname(__file__), "..", "public", "docs")


def recalc(src, tmp):
    subprocess.run(["soffice", "--headless", "--calc", "--convert-to", "xlsx", "--outdir", tmp, src],
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    return os.path.join(tmp, os.path.basename(src))


def color(c):
    if c is None or c.type != "rgb" or not isinstance(c.rgb, str):
        return None
    rgb = c.rgb[-6:].upper()
    return None if rgb in ("FFFFFF", "000000") else rgb


def show(v, fmt, rtl):
    if v is None:
        return ""
    if isinstance(v, bool):
        return str(v)
    if isinstance(v, (datetime.date, datetime.datetime)):
        s = v.strftime("%Y-%m-%d")
    elif isinstance(v, (int, float)):
        f = (fmt or "").split("]")[-1]
        if "%" in f:
            s = f"{v * 100:.{1 if '.0' in f else 0}f}%"
        elif "#,##0" in f:
            s = f"{v:,.{2 if '.00' in f else 0}f}"
        elif isinstance(v, float) and not v.is_integer():
            s = f"{v:.2f}".rstrip("0").rstrip(".")
        else:
            s = str(int(v))
        if rtl:
            s = s.translate(AR).replace(",", "٬").replace(".", "٫")
    else:
        return str(v)
    return s.translate(AR) if rtl and isinstance(v, (datetime.date, datetime.datetime)) else s


def cf_rules(ws):
    out = []
    for rng in ws.conditional_formatting:
        for rule in rng.rules:
            if rule.type != "cellIs" or not rule.dxf or not rule.dxf.fill:
                continue
            fill = color(rule.dxf.fill.fgColor) or color(rule.dxf.fill.bgColor)
            fc = color(rule.dxf.font.color) if rule.dxf.font and rule.dxf.font.color else None
            try:
                vals = [float(x.strip('"')) if x.strip('"').replace(".", "", 1).isdigit() else x.strip('"') for x in rule.formula]
            except Exception:
                continue
            out.append((rng.sqref, rule.operator, vals, fill, fc))
    return out


def match(op, vals, v):
    try:
        if op == "equal":
            return v == vals[0] or str(v) == str(vals[0])
        if op == "between":
            return float(vals[0]) <= float(v) <= float(vals[1])
        if op == "greaterThanOrEqual":
            return float(v) >= float(vals[0])
        if op == "lessThanOrEqual":
            return float(v) <= float(vals[0])
    except (TypeError, ValueError):
        return False
    return False


def export(path):
    tmp = tempfile.mkdtemp()
    try:
        styled = openpyxl.load_workbook(path)
        valued = openpyxl.load_workbook(recalc(os.path.abspath(path), tmp), data_only=True)
        sheets = []
        for ws in styled.worksheets:
            wv = valued[ws.title]
            rtl = bool(ws.sheet_view.rightToLeft)
            rules = cf_rules(ws)
            last_r, last_c = 0, 0
            for row in wv.iter_rows():
                for c in row:
                    if c.value not in (None, ""):
                        last_r, last_c = max(last_r, c.row), max(last_c, c.column)
            rows = []
            for r in range(1, last_r + 1):
                cells = []
                for col in range(1, last_c + 1):
                    sc, vc = ws.cell(r, col), wv.cell(r, col)
                    cell = {"t": show(vc.value, sc.number_format, rtl)}
                    fill = color(sc.fill.fgColor) if sc.fill and sc.fill.fill_type == "solid" else None
                    fc = color(sc.font.color) if sc.font and sc.font.color else None
                    for sqref, op, vals, f2, fc2 in rules:
                        if sc.coordinate in sqref and match(op, vals, vc.value):
                            fill, fc = f2 or fill, fc2 or fc
                    if fill: cell["f"] = fill
                    if fc and fc not in ("1B2A2E",): cell["c"] = fc
                    if sc.font and sc.font.bold: cell["b"] = 1
                    cells.append(cell if len(cell) > 1 else cell["t"])
                rows.append(cells)
            widths = [round(ws.column_dimensions[openpyxl.utils.get_column_letter(i)].width or 10) for i in range(1, last_c + 1)]
            freeze = ws.freeze_panes
            head = int("".join(ch for ch in freeze if ch.isdigit())) - 1 if freeze else 0
            sheets.append({"name": ws.title, "rtl": rtl, "widths": widths, "head": head, "rows": rows})
        out = os.path.splitext(path)[0] + ".json"
        with open(out, "w", encoding="utf-8") as fh:
            json.dump({"sheets": sheets}, fh, ensure_ascii=False, separators=(",", ":"))
        print("wrote", out, os.path.getsize(out) // 1024, "KB")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    files = sys.argv[1:] or [f for f in sorted(glob.glob(os.path.join(DOCS, "*.xlsx")))
                             if not os.path.exists(os.path.splitext(f)[0] + ".json")]
    for f in files:
        export(f)
