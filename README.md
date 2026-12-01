# Corridor OS: MVP

The operating system for expanded access (compassionate use) across all 27 EU member states.
One shared country-rules database powers four workspaces: **patients & families, doctors, biotech, regulators (coming soon)**, plus a public website.

> **Demo only.** Every patient, doctor, drug and company is fictional. Country data comes from the research sheet *Comparative Regulatory Framework of Expanded Access Programs Across EU Member States* (Nov 2026) and is **not regulatory advice** until regulators confirm it.

---

## 1. Open it in VS Code

1. Open **VS Code** → **File → Open Folder…** → choose this `corridor-os` folder.
2. Install the **Live Server** extension (VS Code will suggest it when you open the folder; or search "Live Server" by Ritwick Dey in Extensions).
3. Right-click `index.html` → **Open with Live Server**. The site opens in your browser and reloads every time you save a file.

No installs, no build step, no terminal needed. (Double-clicking `index.html` also works.)

**Try it:** *Sign in* → pick a demo workspace, or use the yellow **View as** bar to jump between Patient / Physician / Biotech / Regulator. Click **Reset** in that bar to restore the demo data.

## 2. Put it on GitHub (+ get a shareable link)

**Easiest (no terminal):** in VS Code click the **Source Control** icon (left bar) → **Publish to GitHub** → choose *Public* or *Private* → done.

**Or in the terminal** (VS Code: **Terminal → New Terminal**):

```bash
git init
git add .
git commit -m "Corridor OS MVP"
git branch -M main
git remote add origin https://github.com/<your-username>/corridor-os.git
git push -u origin main
```

**Live link for YC:** on GitHub open the repo → **Settings → Pages** → *Source: Deploy from a branch* → `main` / `/ (root)` → **Save**.
In a minute or two it's live at `https://<your-username>.github.io/corridor-os/`. (GitHub Pages on a private repo needs a paid plan, so make the repo public or use Netlify/Vercel drag-and-drop instead.)

## 3. Where things are

```
index.html                  entry point (loads everything in order)
css/theme.css               COLOURS + fonts: change the palette here
css/app.css                 layout and components
js/data/countries.js        27-country database        ← replace with verified research
js/data/content.js          website copy, guides, templates, glossary, news  ← edit text here
js/data/demo.js             fictional demo people, requests, appointments…
js/store.js                 shared data + actions (create request, sign, ship…)
js/ui.js                    app shell, icons, logo, modals, help tour, settings
js/forms.js                 form autofill (which field comes from where)
js/eligibility.js           patient ↔ program matching
js/views/public.js          website, sign-in, sign-up, onboarding (pg 1–11, 20–24, 67)
js/views/patient.js         patient & family workspace (pg 12–19)
js/views/doctor.js          doctor workspace (pg 25–31, 47–56)
js/views/doctor-request.js  open request, documents, popups, new-request wizard (pg 32–46)
js/views/biotech.js         biotech workspace (pg 57–66)
js/views/regulator.js       regulator "coming soon" (pg 68–69)
js/views/common.js          messages, calendar, settings, report issue (all workspaces)
js/app.js                   router (URLs like #/doctor/requests)
docs/SKETCH-MAP.md          your sketch page numbers → URLs in the app
```

## 4. Things to replace (marked in the files)

| What | Where |
|---|---|
| Tagline, mission, About us text | `js/data/content.js` (marked DRAFT) |
| Contact email / phone / address / fax | `js/data/content.js` → `contact` (shows as yellow placeholders) |
| Biotech + regulator onboarding questions | `js/views/public.js` → `pages.onboarding` (marked "Draft questions") |
| Guides & templates | `js/data/content.js` → `guides`, `templates` |
| Country data (generated from the research sheet) | `js/data/countries.js` |
| Doctor form field lists (from the Doctor Audit tab, still placeholders) | `forms[]` per country in `js/data/countries.js` (only Italy mapped) |
| Doctor profile fields (from your form-audit spreadsheet) | `js/views/doctor.js` → `PROFILE` and `js/forms.js` |
| Colours | `css/theme.css` (`--c-900` … `--c-50`) |

## 5. Path to production (not in the MVP)

- Real accounts and roles (e.g. Supabase or Auth0) and a backend database instead of the browser's localStorage
- GDPR: health data is special-category data. Needs EU hosting, encryption, audit logs, a DPIA and data-processing agreements
- Verified country data with sources and "last checked" dates
- Real PDF generation of filled national forms + qualified e-signatures
- Email/SMS notifications; translations (the language setting is saved but the interface is English-only for now)
