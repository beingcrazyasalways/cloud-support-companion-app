const assert = require("node:assert/strict");
const { classifyIncident, severityFor, buildSummary } = require("./triage.js");

assert.equal(classifyIncident("NXDOMAIN for app.example.com", "all users").category, "dns");
assert.equal(classifyIncident("Neon remaining connection slots", "many users").severity, "P2");
assert.equal(classifyIncident("429 Too Many Requests", "degraded").category, "rate-limit");
assert.equal(severityFor("production down"), "P1");
assert.match(buildSummary({ service: "ASN", impact: "many users", errorText: "503 upstream", firstSeen: "2026-12-20T21:00", customerNote: "booking failing" }), /category: dependency/);
console.log("triage tests passed");
