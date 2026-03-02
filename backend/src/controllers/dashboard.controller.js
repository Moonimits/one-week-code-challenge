class DashboardController {
  constructor(fastify) {
    this.db = fastify.mongo.db;
  }

  getSummary = async (req, res) => {
    const salesCollection = this.db.collection("sales");
    const productCollection = this.db.collection("products");
    const customerCollection = this.db.collection("customers");

    const totalSales = await salesCollection
      .aggregate([
        {
          $group: {
            _id: null,
            total: { $sum: "$totalPrice" },
          },
        },
      ])
      .toArray();

    const totalProducts = await productCollection.countDocuments();
    const totalCustomers = await customerCollection.countDocuments();

    res.send({
      totalProducts,
      totalCustomers,
      totalSales: totalSales[0].total,
    });
  };
}

export default DashboardController;
