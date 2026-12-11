#!/usr/bin/env python3
"""gm-c9g.1: build the free client session tracker template.

Source of truth for public/downloads/gymbo-client-session-tracker.xlsx (also the file
pm imports into Google Sheets for the /copy link). Re-run after any change:
    python3 scripts/build-session-tracker-xlsx.py
Example rows use fake names only (Client A, Client B). No real data, no PII.
"""
import datetime as dt
import pathlib
from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.worksheet.datavalidation import DataValidation

OUT = pathlib.Path(__file__).resolve().parent.parent / "public/downloads/gymbo-client-session-tracker.xlsx"
ROWS = 500       # data rows on Sessions / Payments
CLIENTS = 100    # client rows on Clients / Summary
HEAD_FILL = PatternFill("solid", fgColor="FFE0B2")
HEAD_FONT = Font(bold=True)
INR = '"₹"#,##0'
DATE = "DD-MMM-YYYY"


def header(ws, cols):
    for i, (name, width) in enumerate(cols, start=1):
        c = ws.cell(row=1, column=i, value=name)
        c.font, c.fill = HEAD_FONT, HEAD_FILL
        c.alignment = Alignment(vertical="center")
        ws.column_dimensions[c.column_letter].width = width
    ws.freeze_panes = "A2"


def fmt(ws, col, number_format, last):
    for r in range(2, last + 1):
        ws[f"{col}{r}"].number_format = number_format


wb = Workbook()

# Clients: one row per client and pack.
cl = wb.active
cl.title = "Clients"
header(cl, [("Client name", 22), ("Phone (optional)", 18), ("Sessions in pack", 17),
            ("Pack price (₹)", 16), ("Start date", 14)])
d0 = dt.date(2026, 12, 1)
cl.append(["Client A", "", 12, 6000, d0])
cl.append(["Client B", "", 8, 4800, d0 + dt.timedelta(days=3)])
fmt(cl, "D", INR, CLIENTS + 1)
fmt(cl, "E", DATE, CLIENTS + 1)

# Sessions: one row per class; Punched = Yes counts against the pack.
se = wb.create_sheet("Sessions")
header(se, [("Date", 14), ("Client name", 22), ("Punched (Yes/No)", 18)])
for i, (day, who, p) in enumerate([(1, "Client A", "Yes"), (3, "Client A", "Yes"),
                                   (4, "Client B", "Yes"), (5, "Client A", "No")]):
    se.append([d0 + dt.timedelta(days=day), who, p])
fmt(se, "A", DATE, ROWS + 1)
dv = DataValidation(type="list", formula1='"Yes,No"', allow_blank=True)
se.add_data_validation(dv)
dv.add(f"C2:C{ROWS + 1}")

# Payments: one row per payment received.
pa = wb.create_sheet("Payments")
header(pa, [("Date paid", 14), ("Client name", 22), ("Amount (₹)", 14),
            ("Mode (UPI/Cash)", 17), ("Next due date", 15)])
pa.append([d0, "Client A", 6000, "UPI", None])
pa.append([d0 + dt.timedelta(days=3), "Client B", 2400, "Cash", d0 + dt.timedelta(days=17)])
fmt(pa, "A", DATE, ROWS + 1)
fmt(pa, "C", INR, ROWS + 1)
fmt(pa, "E", DATE, ROWS + 1)
dv2 = DataValidation(type="list", formula1='"UPI,Cash"', allow_blank=True)
pa.add_data_validation(dv2)
dv2.add(f"D2:D{ROWS + 1}")

# Summary: formulas only, one row per Clients row.
su = wb.create_sheet("Summary")
header(su, [("Client name", 22), ("Sessions in pack", 17), ("Sessions used", 15),
            ("Sessions left", 14), ("Paid (₹)", 13), ("Amount due (₹)", 16)])
for r in range(2, CLIENTS + 2):
    name = f"Clients!A{r}"
    blank = f'IF({name}="",""'
    su[f"A{r}"] = f'={blank},{name})'
    su[f"B{r}"] = f'={blank},Clients!C{r})'
    su[f"C{r}"] = (f'={blank},COUNTIFS(Sessions!$B$2:$B${ROWS + 1},{name},'
                   f'Sessions!$C$2:$C${ROWS + 1},"Yes"))')
    su[f"D{r}"] = f'={blank},B{r}-C{r})'
    su[f"E{r}"] = f'={blank},SUMIFS(Payments!$C$2:$C${ROWS + 1},Payments!$B$2:$B${ROWS + 1},{name}))'
    su[f"F{r}"] = f'={blank},Clients!D{r}-E{r})'
    su[f"E{r}"].number_format = INR
    su[f"F{r}"].number_format = INR

# How to use: plain steps, first tab a user sees after Summary order is set below.
how = wb.create_sheet("How to use", 0)
how.column_dimensions["A"].width = 90
for line in [
    "Gymbo client session tracker (free template from getgymbo.com)",
    "",
    "1. Clients: add one row per client with the sessions in their pack and the pack price.",
    "2. Sessions: add one row per class. Set Punched to Yes when the class counts against the pack.",
    "3. Payments: add one row per payment, with UPI or Cash and the next due date if any.",
    "4. Summary fills in by itself: sessions used, sessions left and amount due per client.",
    "",
    "Client A and Client B are examples. Delete their rows before you start.",
    "Client names must match exactly across tabs.",
]:
    how.append([line])
how["A1"].font = Font(bold=True, size=14)
wb.active = 0

OUT.parent.mkdir(parents=True, exist_ok=True)
wb.save(OUT)
print(OUT)
