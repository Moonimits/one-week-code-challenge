import "dotenv/config";
import Fastify from "fastify";
import cors from "@fastify/cors";
import dbConnector from "./lib/db.js";
import salesRoutes from "./routes/customer.route.js";
import ProductRoute from "./routes/product.route.js";
import SalesRoutes from "./routes/sales.route.js";
import DasboardRoute from "./routes/dashboard.route.js";

const fastify = Fastify({
  logger: true,
  ajv: {
    customOptions: {
      coerceTypes: false,
    },
  },
});

fastify.register(cors, {
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  credentials: true,
});
fastify.register(dbConnector);

fastify.register(DasboardRoute, { prefix: "/api/dashboard" });
fastify.register(salesRoutes, { prefix: "/api/customers" });
fastify.register(ProductRoute, { prefix: "/api/products" });
fastify.register(SalesRoutes, { prefix: "/api/sales" });

fastify.listen({ port: 3000 }, (err, address) => {
  if (err) {
    fastify.log.error(err);
    process.exit(1);
  }
});
