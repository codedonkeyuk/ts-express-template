import { test, describe } from "node:test";
import assert from "node:assert";
import type { Request, Response } from "express";
import pkg from "../../package.json" with { type: "json" };

describe("Ping Router - Unit Test", () => {
  test("should invoke res.json with exact mocked payload values", async (t) => {
    const fixedUptime = 120;
    t.mock.method(process, "uptime", () => fixedUptime);

    const fixedDate = new Date("2026-11-02T20:18:00.000Z");
    t.mock.method(global, "Date", function (this: any, ...args: any) {
      if (args.length === 0) return fixedDate;
      return new (Date as any)(...args);
    });
    Object.setPrototypeOf(global.Date, Date);

    const { default: router } = await import("./ping.ts");

    const pingLayer = router.stack.find(
      (layer: any) => layer.route?.path === "/" && layer.route?.methods?.get,
    );

    if (
      !pingLayer ||
      !pingLayer.route ||
      !Array.isArray(pingLayer.route.stack)
    ) {
      assert.fail("Could not find GET / route handler on the router");
    }

    const handler = pingLayer.route.stack[0]?.handle;

    if (typeof handler !== "function") {
      assert.fail("Route stack handle function not found");
    }

    const mockReq = {} as Request;
    let capturedJson: any = null;
    const mockRes = {
      json: (body: any) => {
        capturedJson = body;
        return mockRes;
      },
    } as unknown as Response;

    handler(mockReq, mockRes, () => {});

    assert.ok(capturedJson, "res.json should have been called");
    assert.deepStrictEqual(capturedJson, {
      status: "success",
      timestamp: "2026-11-02T20:18:00.000",
      uptimeSeconds: fixedUptime,
      version: pkg.version || "UNKNOWN",
      projectName: pkg.name || "UNKNOWN",
      details: {},
    });
  });
});
