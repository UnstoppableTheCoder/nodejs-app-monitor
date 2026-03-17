import type { NextFunction, Request, Response } from "express";
import { requestCounter } from "./requestCounter";
import { activeRequests } from "./activeRequest";
import { requestDurationMs } from "./requestDuration";

export function metricsMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const startTime = Date.now();
  if (req.path !== "/metrics") {
    activeRequests.inc();
  }

  res.on("finish", () => {
    requestCounter.inc({
      method: req.method,
      route: req.path,
      status_code: res.statusCode,
    });

    if (req.path !== "/metrics") {
      activeRequests.dec();

      const endTime = Date.now();
      const timeTaken = endTime - startTime; // ms
      requestDurationMs.observe(
        {
          method: req.method,
          route: req.path,
          status_code: res.statusCode,
        },
        timeTaken, // ms -> later -> convert - seconds -> ms / 1000
      );
    }
  });

  next();
}
