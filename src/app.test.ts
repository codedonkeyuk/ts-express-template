import { test, describe } from "node:test";
import assert from "node:assert";
import express from "express";

describe("App Entrypoint - Initialization Unit Test", () => {
  test("should register required middlewares and routes onto the application instance", async (t) => {
    const registeredPaths: string[] = [];

    t.mock.method(
      express.application,
      "use",
      function (this: any, ...args: any[]) {
        if (typeof args[0] === "string") {
          registeredPaths.push(args[0]);
        }
        return this;
      },
    );

    t.mock.method(express.application, "listen", function (this: any) {
      return this;
    });

    await import("./app.ts");

    const hasDocsRoute = registeredPaths.includes("/docs");
    const hasPingRoute = registeredPaths.includes("/api/ping");

    assert.strictEqual(
      hasDocsRoute,
      true,
      "Application must register /docs middleware route",
    );
    assert.strictEqual(
      hasPingRoute,
      true,
      "Application must register /api/ping middleware route",
    );
  });
});
