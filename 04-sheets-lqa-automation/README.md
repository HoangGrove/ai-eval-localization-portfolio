# 04 — Google Sheets Localization QA Automation (`QA Tools`)

A lightweight **Google Apps Script** utility that turns a raw localization string sheet into an actionable QA workflow with one click from a custom `QA Tools` menu.

## Demo
<img width="640" height="360" alt="04 Sheets" src="https://github.com/user-attachments/assets/77b5e8f7-6056-43d0-ac92-5c03ada48bed" />

## What It Does
- **Custom Menu (`QA Tools`):** Adds a one-click action directly inside the Google Sheets toolbar.
- **Auto-Filter to `To_Fix` Tab:** Automatically extracts every row marked `DRIFT` or `WRONG` into a dedicated `To_Fix` tab (creates the tab if missing, or refreshes it cleanly).
- **Auto-Generate `Summary` Tab:** Counts total strings alongside exact counts and percentages for `CLEAN`, `DRIFT`, `WRONG`, and `BLANK / Unreviewed` rows.
- **Safe Non-Destructive Run:** Keeps the original `Data` tab untouched while refreshing report outputs.

## Sheet Structure (`Data` Tab)
| Column | Field | Example |
| :--- | :--- | :--- |
| A | `ID` | `STR-001` |
| B | `Source (EN)` | `Your session has timed out.` |
| C | `Draft (VI)` | `Phiên của bạn đã hết thời gian chờ.` |
| D | `Status` | `CLEAN` / `DRIFT` / `WRONG` / *(blank)* |
| E | `Fixed (VI)` | `Phiên đăng nhập đã hết hạn.` |

## How to Use
1. Open your Google Sheet and go to **Extensions → Apps Script**.
2. Replace the default code with [`Code.gs`](./Code.gs) and press **Ctrl + S** to save.
3. Reload the spreadsheet (`F5`), then click **QA Tools → Chạy báo cáo & Lọc lỗi (To_Fix + Summary)**.
4. Approve permissions on the first run if prompted (**Advanced → Go to [Project] → Allow**).
