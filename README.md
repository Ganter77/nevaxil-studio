# Nevaxil Studio Website — Multi-page V3

A responsive bilingual studio website with separate pages:
- `index.html`: Home, selected work, and project enquiry/contact
- `services.html`: Services overview and deliverables
- `process.html`: Project methodology and stages
- `about.html`: Studio story and principles

## Run locally
Open Termux in this directory and run:
```bash
python -m http.server 8002 --bind 127.0.0.1
```
Visit `http://127.0.0.1:8002`.

## Main files
- `css/style.css` — design system and responsive layouts
- `js/config.js` — studio contact and social links
- `js/translations.js` — English and Arabic interface text
- `js/app.js` — language persistence, navigation drawer, work filters and email enquiry form

## Before publishing
1. Nevaxil is the final studio name and visual identity.
2. Update `js/config.js` with a real email and verified social profile URLs.
3. Portfolio items are studio concepts, not client commissions. Keep their labels or replace them with authorised work.
4. The form uses `mailto:` and does not store enquiries. A production form needs a backend or a form service.
5. Google Fonts are loaded externally; local fallback fonts are available if offline.
