# Family Expense Tracker (PWA)

A phone app for the family budget: set a monthly limit for each category, see how much is left, and bring in bank transactions automatically.
Your data stays on your phone only. This folder holds only the app code, with no personal data.

Files to upload: `index.html`, `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `README.md`.

## Put it online free with GitHub Pages (one time, about 10 minutes)

1. Sign in at github.com (create a free account if you don't have one).
2. Click **+ → New repository**. Name it `expenses`, choose **Public**, and click **Create repository**.
3. On the new repository page, click **uploading an existing file**. Drag in all the files listed above, then click **Commit changes**.
4. Go to **Settings → Pages**. Under *Branch*, choose `main` and `/ (root)`, then click **Save**.
5. After 1–2 minutes your app is live at `https://<your-github-username>.github.io/expenses/`.

Already using the earlier version at that address? Upload the new files over the old ones. Your saved transactions stay on the phone and appear in the new design.

## Install it on your phone

- **Android (Chrome):** open the link, tap ⋮ → **Install app** (or use the Install button inside the app). It then appears in the Share menu as **Expenses**.
- **iPhone (Safari):** open the link, tap Share → **Add to Home Screen**.

## 1. Load categories from the family Excel sheet

Family tab → **Choose Excel sheet** (.xlsx, .xls or .csv). The app reads any of these layouts:

| Layout | Example columns | Limit used |
|---|---|---|
| Category list | `Category` · `Monthly limit` · `Keywords` | the Monthly limit |
| Monthly summary | `Particulars` · `Sep` · `Oct` · `Nov` | the average of the month columns |
| Expense log | `Date` · `Category` · `Amount` | the average monthly spend |

- Rows called Income, Salary or Total are skipped.
- **Keywords** (optional) are payee words, comma-separated, such as `swiggy, zomato`. Bank transactions containing them go straight to that category.
- Change the sheet any time and load it again. Categories that already have transactions are kept.
- **Download template** gives a ready-made sheet with your current categories.
- Fine-tune limits on the **Limits** tab. **Reset to sheet** brings back the sheet's figures.

## 2. Bring in bank transactions

Choose whose account it is first (Family tab → *Bank account belongs to*).

**Automatic: Gmail alerts (one-time setup, about 10 minutes)**
HDFC emails an alert for every debit and credit. The app can read those emails (read-only) and add the transactions.
1. Go to console.cloud.google.com and create a project (any name).
2. APIs & Services → Library → enable **Gmail API**.
3. OAuth consent screen → External → fill in the app name and your email → under **Test users**, add your Gmail address.
4. Credentials → Create credentials → **OAuth client ID** → *Web application*. Under **Authorised JavaScript origins** add `https://<your-github-username>.github.io`.
5. Copy the Client ID and paste it in the app: Family tab → *Set up Gmail fetch*.
6. Tap **Fetch new transactions**. Google shows a warning that the app is unverified, because it is your own private app. Tap Continue.

Other banks: change the *Gmail search* to that bank's alert sender address.

**Statement file:** NetBanking → Account Statement → download as XLS, Delimited (.txt/.csv) or PDF → Family tab → *Choose statement*. Anything already saved is skipped.

**SMS (Android):** long-press a bank SMS → **Share** → **Expenses**. Or paste messages in the Family tab.

New payees land in **Review**. Pick a category once and the app remembers it for that payee.

(A direct live link to the bank through RBI's Account Aggregator system needs a licensed partner and a server, so it isn't possible in a phone-only app. Gmail alerts are the automatic option.)

## Monthly routine

- **Daily:** tap **+** to add cash spends. Watch the Home screen for categories near or over their limit.
- **Weekly:** Family tab → **Fetch new transactions** (Gmail), then sort anything in Review.
- **Monthly:** Insights → **Copy totals for Excel** and paste into Family Expense Details.xlsx. Family tab → **Download backup** and save it to Google Drive.

## Updating the app later

Upload the changed files to the same GitHub repository (Add file → Upload files). Your phone picks up the update the next time you open the app with internet.
