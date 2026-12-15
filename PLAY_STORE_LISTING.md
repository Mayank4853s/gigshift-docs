# GigShift — Google Play Store Listing Kit

- **App Package:** `com.teakindia.shiftrecord`
- **Version:** `1.0.2` (`versionCode 2`)
- **SDK:** `minSdk 24` (Android 7.0+) · `targetSdk 36`
- **Kit Dashboard:** [`index.html`](./index.html) · Hosted: `https://mayank4853s.github.io/gigshift-docs/`
- **Privacy Policy HTML:** [`privacy-policy.html`](./privacy-policy.html) · Hosted: `https://mayank4853s.github.io/gigshift-docs/privacy-policy.html`
- **Delete Account HTML:** [`delete-account.html`](./delete-account.html) · Hosted: `https://mayank4853s.github.io/gigshift-docs/delete-account.html`

---

## 1. Store Listing Copy

### App Name (Max 30 chars)
- **Primary (29/30):** `GigShift: Shift & Pay Tracker`
- **Alternative 1 (25/30):** `GigShift — Work & Pay Log`
- **Alternative 2 (26/30):** `GigShift: Gig Work Tracker`

### Short Description (Max 80 chars)
`Track shifts, attendance, overtime, payouts & PDF work reports in 7 languages.` *(78/80 chars)*

### Full Description (Max 4000 chars)
```text
GigShift is a personal shift, attendance, and earnings record-keeper built for delivery partners, quick-commerce riders, drivers, technicians, site workers, and shift-based employees. Keep every shift, packet count, overtime hour, payout, and pending balance organized in one fast, offline-first ledger.

KEY FEATURES

• Home Dashboard & Quick Check-In
View monthly earned, received, and pending totals at a glance with a settlement progress bar, weekly earnings chart, platform filter bar, privacy hide/show amounts toggle, and one-tap today check-in.

• Visual Attendance Calendar
Mark Present, Absent, or Half-Day on a color-coded monthly calendar. Log multiple shifts per day, packet or unit counts, shift hours, overtime, and cash-on-delivery (COD) collected vs deposited.

• Multi-Platform & Flexible Pay Models
Track work across multiple companies or platforms in one place. Supports per-packet, per-trip, per-job, per-shift, hourly, and monthly salary calculations with custom shift presets and built-in shift overlap protection.

• Overtime, Payments & Incentives Tracker
Record payouts received via UPI, Bank Transfer, or Cash with reference numbers. Track surge bonuses, order targets, attendance bonuses, fuel allowances, and tips separately as Paid or Pending.

• Instant PDF & CSV Work Reports
Generate clean A4 PDF statements and CSV spreadsheets for 7 days, 15 days, 30 days, This Month, Last Month, or custom date ranges, and share them directly from the app.

• 7 Indian Languages Supported
Switch the entire app and exported PDF reports anytime between:
English, हिन्दी (Hindi), मराठी (Marathi), বাংলা (Bengali), தமிழ் (Tamil), తెలుగు (Telugu), and ગુજરાતી (Gujarati).

• Smart Pre-Shift Alarms & Home Screen Widget
Get 30-minute pre-shift reminders with quick Mark Present and Snooze actions (smartly skipped if you already marked attendance), plus an Android Home Screen widget for one-tap status updates.

• Offline-First Storage & Optional Cloud Backup
Your data is stored locally on your device and works without internet. Create manual or scheduled local JSON backups anytime, or optionally sign in with email to sync your records and backups across devices.

• High-Contrast Light & Dark Themes
Designed for outdoor sunlight legibility with Light, Dark, and System modes plus 5 high-contrast color themes.

TRANSPARENCY & INDEPENDENCE NOTICE
GigShift is an independent personal work-log and earnings calculator. It does not offer jobs, loans, or direct wage payouts, and is not affiliated with or endorsed by any third-party delivery, logistics, or gig platform. Optional non-intrusive ads may be shown when enabled.
```

### What's New / Release Notes for v1.0.2 (Max 500 chars)
```text
GigShift v1.0.2:
• Track daily shifts, attendance calendar, packets, overtime & COD cash
• Monitor multi-platform earnings, UPI/bank settlements & bonus incentives
• Export & share A4 PDF and CSV work reports
• 7 languages: English, Hindi, Marathi, Bengali, Tamil, Telugu & Gujarati
• Home Screen widget, 30-min pre-shift alarms & 5 high-contrast themes
• Offline-first local JSON backup + optional email cloud sync & in-app account deletion
```

---

## 2. Play Console Settings & Declarations

| Field | Recommended Value | Notes |
|---|---|---|
| **App Category** | `Productivity` | Avoids Financial Services / Personal Loan declarations triggered by `Finance` |
| **Tags (up to 5)** | `Productivity`, `Business`, `Time tracking`, `Calendar`, `Expense tracking` | Pick closest equivalents in Play Console tag selector |
| **App Access** | All functionality available without special access | Offline-first; email login is optional for cloud backup/sync |
| **Ads Declaration** | **Yes, my app contains ads** | `play-services-ads` + `AD_ID` + AdMob App ID (`ca-app-pub-7487292576738685~2037272175`) are in the release build |
| **Target Audience** | `18 and over` | Working adults / gig & shift workers |
| **Content Rating (IARC)** | `Everyone / PEGI 3 / 3+` | Answer No to violence, UGC/chat, location sharing, unrestricted web access |
| **Contact Email** | `support@teakindia.com` | Replace with your live developer support email before publishing |

---

## 3. Data Safety Checklist & Permissions

- **Collects or shares required user data?** `Yes` (optional Supabase Cloud Sync + Google Mobile Ads SDK).
- **Encrypted in transit?** `Yes` (HTTPS/TLS for Supabase & AdMob).
- **Account deletion available?** `Yes` — Instant in-app (*Profile → Cloud Account & Sync → Delete Cloud Account*) + Web URL (`https://mayank4853s.github.io/gigshift-docs/delete-account.html`).
- **Data sold to third parties?** `No`.
- **Data types:**
  - **Email address** *(Optional, when signed in for Cloud Sync)* — Account management, App functionality.
  - **Name, Phone, Address, User IDs** *(Optional, when synced to `worker_profiles`)* — App functionality.
  - **Photos** *(Optional, if user uploads avatar to Supabase `avatars` bucket)* — App functionality.
  - **Advertising ID (`AD_ID`), App interactions / Diagnostics** *(Google Mobile Ads SDK)* — Advertising/marketing, Analytics, Fraud prevention.
- **Manifest Permissions (`AndroidManifest.xml`):**
  - `INTERNET`, `ACCESS_NETWORK_STATE`: Optional cloud sync & AdMob.
  - `CAMERA` (`required=false`): Optional profile photo capture inside Profile settings.
  - `POST_NOTIFICATIONS`: Daily attendance & 30-min pre-shift reminders.
  - `SCHEDULE_EXACT_ALARM`, `RECEIVE_BOOT_COMPLETED`, `VIBRATE`: Exact 30-min pre-shift alarms & reboot re-arming.

### Pre-Submission Policy Audit (All 3 Resolved for v1.0.2!)
1. **[Resolved] Account Deletion Requirement:** Instant in-app deletion is wired via *Profile → Cloud Account & Sync → Delete Cloud Account* (`delete_my_account()` RPC deleting `auth.users`, 8 synced tables, and `avatars`/`backups` storage buckets), paired with the web deletion page [`delete-account.html`](./delete-account.html) (`https://mayank4853s.github.io/gigshift-docs/delete-account.html`). Data Safety is now `Account deletion available = Yes`. **Supabase setup note:** apply SQL migration `supabase/migrations/20261215000004_delete_my_account_rpc.sql` on your hosted Supabase project before shipping.
2. **[Resolved] `USE_EXACT_ALARM` Removed:** Removed `USE_EXACT_ALARM` from `AndroidManifest.xml`; the app now declares `SCHEDULE_EXACT_ALARM` only for pre-shift reminder alarms.
3. **[Resolved] In-App Privacy Policy Link:** `ProfileScreen.kt` Privacy Policy row opens the hosted HTTPS Privacy Policy URL (`https://mayank4853s.github.io/gigshift-docs/privacy-policy.html`) instead of a local Toast.

---

## 4. Visual Assets (`assets/`)

| Asset | File | Exact Dimensions |
|---|---|---|
| **App Icon** | `assets/icon-512x512.png` | `512 × 512` PNG |
| **Feature Graphic** | `assets/feature-graphic-1024x500.png` | `1024 × 500` PNG |
| **Screenshot 1 (Home)** | `assets/screenshot-1-home.png` | `1080 × 1920` PNG |
| **Screenshot 2 (Attendance)** | `assets/screenshot-2-attendance.png` | `1080 × 1920` PNG |
| **Screenshot 3 (Earnings)** | `assets/screenshot-3-earnings.png` | `1080 × 1920` PNG |
| **Screenshot 4 (Payments)** | `assets/screenshot-4-payments.png` | `1080 × 1920` PNG |
| **Screenshot 5 (Reports)** | `assets/screenshot-5-reports.png` | `1080 × 1920` PNG |
| **Screenshot 6 (Profile/Lang/Sync)** | `assets/screenshot-6-profile.png` | `1080 × 1920` PNG |
