class CustomerController {
  constructor(fastify) {
    this.ObjectId = fastify.mongo.ObjectId;
    this.collection = fastify.mongo.db.collection("customers");
  }

  getCustomers = async (req, res) => {
    const result = await this.collection.find().toArray();

    res.send(result);
  };

  createNewCustomer = async (req, res) => {
    const { name, email } = req.body;

    const result = await this.collection.insertOne({ name, email, createdAt: new Date() });

    res.send(result);
  };

  updateCustomer = async (req, res) => {
    const { id } = req.params;
    const { name, email } = req.body;

    const result = await this.collection.updateOne({ _id: new this.ObjectId(id) }, { $set: { name, email } });

    res.send(result);
  };
}

export default CustomerController;
