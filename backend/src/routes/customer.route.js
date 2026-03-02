import CustomerController from "../controllers/customer.controller.js";
import { createCustomerSchema, getCustomersSchema, updateCustomerSchema } from "../options/customer.options.js";

async function salesRoutes(fastify, options) {
  const controller = new CustomerController(fastify);

  fastify.get("/", { schema: getCustomersSchema }, controller.getCustomers);
  fastify.post("/create", { schema: createCustomerSchema }, controller.createNewCustomer);
  fastify.put("/update/:id", { schema: updateCustomerSchema }, controller.updateCustomer);
}

export default salesRoutes;
