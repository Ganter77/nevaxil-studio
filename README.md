# Nevaxil Studio Website — Multi-page Cleanup

A responsive bilingual (English / Arabic RTL) studio website with four pages:
- `index.html`: Home, studio concepts, and project enquiry form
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
- `css/style.css` — original visual system and responsive layouts
- `css/pro.css` — refinement layer, compact navigation, and responsive adjustments
- `js/config.js` — studio contact and social links
- `js/translations.js` — English and Arabic interface text
- `js/app.js` — language switching, navigation, SEO language metadata, and Netlify Forms submission
- `og-image.png` — 1200 × 630 social sharing image

## Contact form
The project enquiry form is configured for Netlify Forms using the `project-enquiry` form name and a `bot-field` honeypot. Netlify detects the form when this static site is deployed. After publishing, submit one test enquiry from the live site and confirm that it appears in the Netlify dashboard under Forms.

The form sends asynchronously and displays success or error feedback in the active language. The visible studio email remains `feroun39@gmail.com`.

## Before publishing
1. Keep the portfolio concepts clearly identified as studio concepts, not commissioned client projects.
2. Add only verified WhatsApp or social profile URLs to `js/config.js` if/when they are ready.
3. Google Fonts are loaded externally; local fallback fonts remain available if offline.
4. Each page includes a unique search description and Open Graph metadata. The Open Graph image is `og-image.png`.


## Visual identity update
The interface accent palette now uses balanced electric lime on a charcoal/graphite base. Layout, typography, page structure and portfolio concept artwork remain unchanged. Social preview image updated to match.
