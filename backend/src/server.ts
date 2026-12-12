import "dotenv/config";
import express from "express";
import healthRouter from "./routes/health.routes";

const app = express();
const port = Number(process.env.PORT ?? 4000);

app.use("/api", healthRouter);

app.listen(port, () => {
  console.log(`LeafLine API listening on http://localhost:${port}`);
});
