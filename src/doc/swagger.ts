import swaggerJSDoc from "swagger-jsdoc";

export const swaggerSpecs = swaggerJSDoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Storefront API",
      version: "1.0.0",
      description: "API documentation for the Storefront application",
    },
    servers: [
      {
        url: "http://localhost:5000/api",
      },
    ],
  },
    apis: ["./src/routes/*.ts", "./src/modules/*/*.ts"],
});