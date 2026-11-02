import express from "express";
import type { Router, Request, Response } from "express";
import type PingResponse from "../types/PingResponse.ts";

import pkg from "../../package.json" with { type: "json" };

const router: Router = express.Router();

const UNKNOWN = "UNKNOWN";
const projectName = pkg.name || UNKNOWN;
const version = pkg.version || UNKNOWN;

/**
 * @openapi
 * /api/ping:
 *   get:
 *     summary: Ping the server
 *     description: Returns status, uptime, and version information
 *     responses:
 *       200:
 *         description: Success
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 timestamp:
 *                   type: string
 *                   example: 2026-11-02T20:18:00.000
 *                 uptimeSeconds:
 *                   type: integer
 *                   example: 120
 *                 version:
 *                   type: string
 *                   example: 0.0.1
 *                 projectName:
 *                   type: string
 *                   example: ts-express-template
 *                 details:
 *                   type: object
 *                   example: {}
 */
router.get("/", (_req: Request, res: Response<PingResponse>) => {
  const uptimeSeconds = Math.floor(process.uptime());

  const timestamp = new Date().toISOString().replace("Z", "");

  const details: Record<string, any> = {};

  res.json({
    status: "success",
    timestamp,
    uptimeSeconds,
    version,
    projectName,
    details,
  });
});

export default router;
