import client from "prom-client";

export const activeRequests = new client.Gauge({
  name: "http_active_requests",
  help: "No of http active request",
});
