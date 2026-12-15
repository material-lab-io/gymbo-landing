#!/usr/bin/env python3
"""gm-705.23: build the free two-tab trainer spreadsheet template linked from
/guide/personal-trainer-spreadsheet-vs-app/. Re-run after any change:
    python3 scripts/build-spreadsheet-template-xlsx.py
Output: public/downloads/gymbo-trainer-spreadsheet-template.xlsx
Columns are the ones the guide lists. Example rows use fake names only (Client A, Client B).
Sessions taken counts rows on the Sessions tab for the client, not counting type "Missed".
Sessions left and Balance are formulas; a row turns red when sessions left is 2 or fewer or the balance is above zero.
"""
import datetime as dt
import pathlib
from openpyxl import Workbook
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.worksheet.datavalidation import DataValidation

OUT = pathlib.Path(__file__).resolve().parent.parent / "public/downloads/gymbo-trainer-spreadsheet-template.xlsx"
CLIENTS = 100   # client rows on the Clients tab
ROWS = 500      # rows on the Sessions tab
HEAD_FILL = PatternFill("solid", fgColor="FFE0B2")
RED_FILL = PatternFill("solid", bgColor="FFC7CE", fgColor="FFC7CE")
INR = '"₹"#,##0'
DATE = "DD-MMM-YYYY"


def header(ws, cols):
    for i, (name, width) in enumerate(cols, start=1):
        c = ws.cell(row=1, column=i, value=name)
        c.font, c.fill = Font(bold=True), HEAD_FILL
        c.alignment = Alignment(vertical="center")
        ws.column_dimensions[c.column_letter].width = width
    ws.freeze_panes = "A2"


def fmt(ws, col, number_format, last):
    for r in range(2, last + 1):
        ws[f"{col}{r}"].number_format = number_format


wb = Workbook()
cl = wb.active
cl.title = "Clients"
header(cl, [("Client name", 22), ("Phone", 16), ("Plan type", 18), ("Pack start date", 16),
            ("Sessions bought", 16), ("Sessions taken", 15), ("Sessions left", 14),
            ("Amount due", 14), ("Amount paid", 14), ("Balance", 12),
            ("Renewal date", 15), ("Notes", 30)])
d0 = dt.date(2026, 12, 1)
cl.append(["Client A", "", "Pack of 10", d0, 10, None, None, 5000, 5000, None, d0 + dt.timedelta(days=60), ""])
cl.append(["Client B", "", "Pack of 20", d0, 20, None, None, 9000, 6000, None, d0 + dt.timedelta(days=90), ""])
for r in range(2, CLIENTS + 2):
    cl[f"F{r}"] = f'=IF($A{r}="","",COUNTIFS(Sessions!$B$2:$B${ROWS + 1},$A{r},Sessions!$C$2:$C${ROWS + 1},"<>Missed"))'
    cl[f"G{r}"] = f'=IF($A{r}="","",$E{r}-$F{r})'
    cl[f"J{r}"] = f'=IF($A{r}="","",$H{r}-$I{r})'
fmt(cl, "D", DATE, CLIENTS + 1)
fmt(cl, "H", INR, CLIENTS + 1)
fmt(cl, "I", INR, CLIENTS + 1)
fmt(cl, "J", INR, CLIENTS + 1)
fmt(cl, "K", DATE, CLIENTS + 1)
dv = DataValidation(type="list", formula1='"Monthly,Pack of 10,Pack of 20,Drop-in"', allow_blank=True)
dv.errorStyle = "information"
cl.add_data_validation(dv)
dv.add(f"C2:C{CLIENTS + 1}")
cl.conditional_formatting.add(
    f"A2:L{CLIENTS + 1}",
    FormulaRule(formula=['AND($A2<>"",OR($G2<=2,$J2>0))'], fill=RED_FILL),
)

se = wb.create_sheet("Sessions")
header(se, [("Date", 14), ("Client name", 22), ("Session type", 16), ("Notes", 36)])
for day, who, kind in [(1, "Client A", "Training"), (3, "Client A", "Training"), (4, "Client B", "Assessment"), (5, "Client A", "Missed")]:
    se.append([d0 + dt.timedelta(days=day), who, kind, ""])
fmt(se, "A", DATE, ROWS + 1)
dv2 = DataValidation(type="list", formula1='"Training,Assessment,Missed"', allow_blank=True)
se.add_data_validation(dv2)
dv2.add(f"C2:C{ROWS + 1}")

OUT.parent.mkdir(parents=True, exist_ok=True)
wb.save(OUT)
print(f"wrote {OUT}")
