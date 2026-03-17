import client from "prom-client";

export const requestDurationMs = new client.Histogram({
  name: "http_requests_duration_ms",
  help: "Duration of HTTP request in ms",
  buckets: [0.1, 5, 20, 50, 100, 500, 1000, 3000, 5000],
  labelNames: ["method", "route", "status_code"],
});
