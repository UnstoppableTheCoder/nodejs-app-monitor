import express from "express";
import { metricsMiddleware } from "./metrics/middleware";
import client from "prom-client";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(metricsMiddleware);

app.get("/", (req, res) => {
  res.send("This is the home route");
});

app.get("/health-check", (req, res) => {
  res.send("OK");
});

app.get("/cpu", async (req, res) => {
  await new Promise((resolve) => setTimeout(resolve, 10000));
  res.json({ message: "Computation is done" });
});

app.get("/users", (req, res) => {
  res.json({ user: { name: "Vipendra", age: 24 } });
});

app.get("/metrics", async (req, res) => {
  const metrics = await client.register.metrics();
  res.set("Content-Type", client.register.contentType);
  res.end(metrics);
});

app.use((req, res) => {
  res.status(404).json({ message: "Not found" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


