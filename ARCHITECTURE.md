# Architecture

```text
Mobile browser / installed PWA
  -> app shell cached by service worker
  -> triage.js classifies symptom + impact
  -> localStorage draft autosave
  -> offline queue for escalation summaries
  -> user copies summary into CRM/ticket system
```

## Design decisions
- **Local-first by default:** incident notes can contain customer context, so the app does not transmit data.
- **Shared logic:** `triage.js` is used by the browser UI and Node tests, reducing drift between product behaviour and tests.
- **Resilience:** drafts survive reload/backgrounding; queued summaries survive offline periods.
- **Accessibility:** labels are explicit, tap targets are at least 44px, and status text is announced through an aria-live region.
