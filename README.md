# Cloud Support Companion App

A mobile-first Progressive Web App by Suryansh Thakur for cloud support engineers: capture an incident, classify it, save a draft safely, and produce an escalation-ready summary.

## What it demonstrates
- App development with HTML, CSS and JavaScript
- PWA installability with a web app manifest and service worker
- Real-life resilience: draft autosave, offline queue, restore after reload, clear sync state
- Cloud incident triage logic shared between the UI and tests
- Accessible mobile layout with large tap targets and no hover-only actions

## Features
- Incident form: service, impact, error text, first-seen time and customer note
- Automatic category and severity suggestion: DNS, TLS, database, auth, rate-limit, deployment or dependency
- Draft autosave to localStorage with "draft restored" state
- Offline queue for summaries created without connectivity
- One-tap escalation summary generator for tickets

## Run locally
```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Test the logic
```bash
node test_triage.js
```

## Deployment
Deploy as a static site on GitHub Pages, Vercel or Netlify. The service worker caches the app shell; incident drafts stay on the device until the user chooses to share a summary.

## Interview talking points
- Why a PWA: one codebase, installable on phones, works offline, and fits support work during travel or poor connectivity.
- Why autosave: support engineers get interrupted by calls and notifications; losing a half-written incident note is a product failure.
- Why local-first: incident notes may contain customer context, so the app does not send data anywhere by default.
