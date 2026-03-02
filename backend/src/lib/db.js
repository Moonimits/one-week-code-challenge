import fastifyPlugin from "fastify-plugin";
import fastifyMongo from "@fastify/mongodb";

async function mongodbConnection(fastify, options) {
  fastify.register(fastifyMongo, {
    url: process.env.MONGO_DB_URI,
    database: "code-challege-db",
  });
}

export default fastifyPlugin(mongodbConnection);
