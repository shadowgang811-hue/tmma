# TMMA

**TMMA — Trader's Mobile Markets Association**

A mobile-first platform foundation for connecting market customers, traders and stores.

## Install TMMA on a device

TMMA is configured as a Progressive Web App (PWA):

- The web app manifest defines its name, icon, theme and standalone display mode.
- The TMMA SVG icon is used for the browser tab and supported install surfaces.
- The service worker caches the app shell and provides a basic offline fallback after the first successful load.
- The **Install TMMA** button uses the browser's native install prompt when available. On browsers without that prompt, it displays the relevant Add to Home Screen guidance.

For installation, deploy the site over **HTTPS** (Cloudflare Pages provides HTTPS), open it in a supported browser, then choose **Install TMMA** or **Add to Home Screen**. On iPhone/iPad, open the site in Safari, tap Share, then Add to Home Screen.

## Current foundation

- **Welcome page:** TMMA identity, African market photography and a concise platform introduction.
- **Create account:** opens three account types — Customer, Trader and Store.
- **Log in:** matching phone-number and password screen.
- **Responsive design:** mobile-first layout with a desktop presentation.
- **Lightweight interactions:** simple screen navigation and account-type selection; no heavy animation framework.

## Run locally

Open `index.html` in a browser, or serve this folder with any static web server.

## Current scope and limitations

This is the visual and navigation foundation only. It does **not** yet include real account creation, authentication, phone verification, a database, payment processing, or role permissions. The login form does not send or store credentials. The three account choices currently select a role and display a next-step message.

Those systems will be designed and implemented in later stages before the platform is used with real users.

## Project structure

- `index.html` — page structure and entry screens
- `styles.css` — TMMA visual identity and responsive styling
- `app.js` — client-side navigation and install interactions
- `manifest.webmanifest` — install metadata and app icon declaration
- `icons/tmma-icon.svg` — TMMA browser and app icon
- `sw.js` — service worker for app-shell caching

Technology development: **Shadow Web**.
