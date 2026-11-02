import express, { type Express } from "express";
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";
import pingRouter from "./routes/ping.ts";

import pkg from "../package.json" with { type: "json" };

const app: Express = express();
app.use(express.json());

const swaggerOptions: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: pkg.name || "API",
      version: pkg.version || "1.0.0",
      description: pkg.description,
    },
  },
  apis: ["./src/routes/*.ts", "./routes/*.ts"],
};

const openapiSpec = swaggerJsdoc(swaggerOptions);

app.use("/docs", swaggerUi.serve, swaggerUi.setup(openapiSpec));

app.use("/api/ping", pingRouter);

const PORT = process.env.PORT || 3000;
app.listen(Number(PORT), "0.0.0.0", () => {
  console.log(
    `REST API container listening on http://localhost:${PORT}/api/ping`,
  );
  console.log(
    `Dynamic Swagger docs available at http://localhost:${PORT}/docs`,
  );
});
