(function (root) {
  const RULES = [
    ["dns", ["nxdomain", "could not resolve", "name or service not known", "cname"], "Resolve the hostname, compare A/AAAA/CNAME with the expected target, and check TTL/recent DNS changes."],
    ["tls", ["ssl", "tls", "certificate", "handshake"], "Check certificate expiry, hostname match, HTTPS binding and redirect rules."],
    ["database", ["postgres", "neon", "connection slots", "could not connect", "deadlock"], "Check database health, connection saturation, env/secret name, network rules and long-running queries."],
    ["auth", ["401", "403", "unauthorized", "forbidden", "session expired"], "Confirm identity, role/permission, token expiry and whether impact is one user or all users."],
    ["rate-limit", ["429", "rate limit", "too many requests", "quota", "throttled"], "Identify limiting layer, affected route/user, retry behaviour and backoff."],
    ["deployment", ["build failed", "deployment failed", "module not found", "env var", "environment variable"], "Read first build/runtime error, compare env names by environment, and check last successful deploy."],
    ["dependency", ["resend", "upstash", "gemini", "timeout", "502", "503", "upstream"], "Check dependency health, timeout settings, fallback behaviour and retry amplification."]
  ];

  function severityFor(impact) {
    const value = String(impact || "").toLowerCase().trim();
    if (["all users", "production down", "data loss", "payments blocked"].includes(value)) return "P1";
    if (["many users", "degraded", "partial outage"].includes(value)) return "P2";
    if (["single user", "workaround available", "cosmetic"].includes(value)) return "P3";
    return "P2";
  }

  function classifyIncident(text, impact) {
    const lowered = String(text || "").toLowerCase();
    for (const [category, keywords, nextCheck] of RULES) {
      if (keywords.some((k) => lowered.includes(k))) {
        return { category, severity: severityFor(impact), nextCheck };
      }
    }
    return { category: "unknown", severity: severityFor(impact), nextCheck: "Capture exact error, timestamp, affected users, recent changes and one successful comparison case." };
  }

  function buildSummary(input) {
    const result = classifyIncident(input.errorText, input.impact);
    return [
      `[${result.severity}] ${input.service || "Service"} — category: ${result.category}`,
      `Impact: ${input.impact || "unknown"}`,
      `First seen: ${input.firstSeen || "not recorded"}`,
      `Symptom: ${input.errorText || ""}`,
      `Customer note: ${input.customerNote || "none"}`,
      `Next check: ${result.nextCheck}`
    ].join("\n");
  }

  const api = { classifyIncident, severityFor, buildSummary };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.CloudTriage = api;
})(typeof window !== "undefined" ? window : globalThis);
