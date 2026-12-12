import { Router } from "express";
import type { Response } from "express";
import type { HealthResponse } from "../types/health";

const router = Router();

router.get("/health", (_request, response: Response<HealthResponse>) => {
  response.status(200).json({ status: "ok" });
});

export default router;
