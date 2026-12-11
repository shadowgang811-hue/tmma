# MTMM

**MTMM — Mubuulo Traders Mobile Market**

A mobile-first platform foundation for connecting market customers, traders and stores.

## Installable website

MTMM is configured as a Progressive Web App (PWA). Its manifest defines the app name, icon, theme and standalone display mode. The service worker caches the app shell and provides a basic offline fallback after the first successful load.

Installation is offered by the browser or device. The website itself does not display a custom install button or installation-success message. Use your browser's own Install or Add to Home Screen option when available.

## Current foundation

- **Welcome page:** MTMM identity, African market photography and a concise platform introduction.
- **Create account:** opens three account types — Customer, Trader and Store. Choosing Store opens the store and chairperson setup flow.
- **Store setup prototype:** captures store identity and chairperson details, then opens a chairperson dashboard preview with committee, trader, instruction and presence areas.
- **Log in:** matching phone-number and password screen.
- **Responsive design:** mobile-first layout with a desktop presentation.
- **Lightweight interactions:** simple screen navigation and account-type selection.

## Run locally

Open `index.html` in a browser, or serve this folder with any static web server.

## Current scope and limitations

This is the visual and navigation foundation only. It does **not** yet include real account creation, authentication, phone verification, a database, payment processing, or role permissions. The login form does not send or store credentials. The Store flow is currently a front-end prototype: it validates matching passwords and displays a dashboard preview, but does not create or save an account. Committee onboarding, instruction delivery and live trader presence require backend services and authenticated member records.

Those systems will be designed and implemented in later stages before the platform is used with real users.

## Project structure

- `index.html` — page structure and entry screens
- `styles.css` — MTMM visual identity and responsive styling
- `app.js` — client-side navigation
- `manifest.webmanifest` — install metadata and app icon declaration
- `icons/mtmm-icon.svg` and `icons/mtmm-192.png` — MTMM browser and app icons
- `sw.js` — service worker for app-shell caching

Technology development: **Shadow Web**.
