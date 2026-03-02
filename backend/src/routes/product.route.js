import ProductController from "../controllers/product.controller.js";
import { createProductSchema, getProductsSchema, updateProductSchema } from "../options/product.options.js";

async function ProductRoute(fastify, options) {
  const controller = new ProductController(fastify);

  fastify.get("/", { schema: getProductsSchema }, controller.getProducts);
  fastify.post("/create", { schema: createProductSchema }, controller.createProduct);
  fastify.put("/update/:id", { schema: updateProductSchema }, controller.updateProduct);
  fastify.delete("/delete/:id", controller.deleteProduct);
}

export default ProductRoute;
