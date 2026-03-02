import SalesController from "../controllers/sales.controller.js";
import { recordSalesSchema, getSalesSchema } from "../options/sales.options.js";

async function SalesRoutes(fastify, options) {
  const controller = new SalesController(fastify);

  fastify.get("/", { schema: getSalesSchema }, controller.getSales);
  fastify.post("/record", { schema: recordSalesSchema }, controller.recordSale);
}

export default SalesRoutes;
