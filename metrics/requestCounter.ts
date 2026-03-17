import client from "prom-client";

export const requestCounter = new client.Counter({
  name: "http_requests_total",
  help: "HTTP request counter for counting the no of requests",
  labelNames: ["method", "route", "status_code"],
});
