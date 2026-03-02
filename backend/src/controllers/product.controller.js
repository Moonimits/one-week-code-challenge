class ProductController {
  constructor(fastify) {
    this.ObjectId = fastify.mongo.ObjectId;
    this.collection = fastify.mongo.db.collection("products");
  }

  getProducts = async (req, res) => {
    const products = await this.collection.find().toArray();

    res.send(products);
  };

  createProduct = async (req, res) => {
    const { name, price, category } = req.body;

    const newProduct = await this.collection.insertOne({ name, price, category });

    res.send({ result: newProduct, message: "Product Successfully Added" });
  };

  updateProduct = async (req, res) => {
    const { id } = req.params;
    const { name, price, category } = req.body;

    const updatedProduct = await this.collection.findOneAndUpdate(
      { _id: new this.ObjectId(id) },
      { $set: { name, price, category } },
      { returnDocument: "after" },
    );

    res.send({ result: updatedProduct, message: "Product Successfully Updated" });
  };

  deleteProduct = async (req, res) => {
    const { id } = req.params;

    const deleteProduct = await this.collection.deleteOne({ _id: new this.ObjectId(id) });

    res.send({ result: deleteProduct, message: "Product Successfully Deleted" });
  };
}

export default ProductController;
