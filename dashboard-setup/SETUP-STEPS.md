# Dashboard setup (one time, about 5 minutes)

1. Go to **sheets.google.com** and create a **Blank spreadsheet**. Name it `English Learning Hub – Activity`.
2. In the sheet, click **Extensions → Apps Script**.
3. Delete everything in the editor, then paste the whole contents of `Code.gs` (this folder). Click **Save** (💾).
4. At the top, choose the function **setup** and click **Run**. Google asks for permission:
   **Review permissions → your account → Advanced → Go to (unsafe) → Allow.**
   (It says "unsafe" only because you wrote the script yourself.)
   Two tabs appear in your sheet: **Activity** and **Classes**.
5. Set your dashboard password: in Apps Script click **⚙ Project Settings** → scroll to **Script Properties** →
   **Add script property** → Property: `DASHBOARD_PASSWORD`, Value: *your password* → **Save**.
6. Click **Deploy → New deployment** → ⚙ **Select type → Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   Click **Deploy**, then **copy the Web app URL** (it ends in `/exec`).
7. Send the Web app URL to Claude (or paste it into `assets/hub-config.js`).

## Class codes
Open the **Classes** tab. Each row is one class: `Class code | Class name | Active (yes/no)`.
Two examples are already there (`RR-12ADV`, `RR-9ADV`). Add, change or switch off codes any time — no code changes needed.

## Your dashboard
`https://ranaenglishhub.github.io/English-Learning-Hub/dashboard/` → enter your password.

## If you change Code.gs later
Deploy → **Manage deployments** → ✏ Edit → Version: **New version** → Deploy. (The URL stays the same.)
