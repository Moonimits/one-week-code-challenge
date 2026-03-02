class SalesController {
  constructor(fastify) {
    this.ObjectId = fastify.mongo.ObjectId;
    this.collection = fastify.mongo.db.collection("sales");
  }

  getSales = async (req, res) => {
    const { month, year } = req.query;

    const thisYear = year ?? new Date().getFullYear();

    const conditions = [{ $eq: [{ $year: "$sale_date" }, Number(thisYear)] }];

    if (month) {
      conditions.push({ $eq: [{ $month: "$sale_date" }, Number(month)] });
    }

    const sales = await this.collection
      .aggregate([
        { $match: { $expr: { $and: conditions } } },
        {
          $lookup: {
            from: "customers",
            localField: "customerId",
            foreignField: "_id",
            as: "customer",
          },
        },
        {
          $lookup: {
            from: "products",
            let: { soldProducts: "$products" },
            pipeline: [
              {
                $match: {
                  $expr: { $in: ["$_id", "$$soldProducts.id"] },
                },
              },
              {
                $addFields: {
                  quantity: {
                    $arrayElemAt: ["$$soldProducts.quantity", { $indexOfArray: ["$$soldProducts.id", "$_id"] }],
                  },
                },
              },
            ],
            as: "products",
          },
        },
        { $unwind: "$customer" },
      ])
      .toArray();

    const totalSales = sales.reduce((acc, item) => acc + item.totalPrice, 0);

    res.send({ result: sales, totalSales });
  };

  recordSale = async (req, res) => {
    const { customerId, products, totalPrice } = req.body;

    const newSale = await this.collection.insertOne({
      customerId: new this.ObjectId(customerId),
      products: products.map((product) => ({ ...product, id: new this.ObjectId(product.id) })),
      totalPrice,
      sale_date: new Date(),
    });

    res.send({ result: newSale, message: "Products Purchased" });
  };
}

export default SalesController;
