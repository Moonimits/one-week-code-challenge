import DashboardController from "../controllers/dashboard.controller.js";

async function DasboardRoute(fastify, options) {
  const controller = new DashboardController(fastify);

  fastify.get("/summary", controller.getSummary);
}

export default DasboardRoute;
