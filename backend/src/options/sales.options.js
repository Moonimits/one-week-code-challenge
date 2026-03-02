export const recordSalesSchema = {
  response: {
    200: {
      type: "object",
      properties: {
        result: {
          type: "object",
          properties: {
            acknowledged: { type: "boolean" },
            insertedId: { type: "string" },
          },
        },
        message: { type: "string" },
      },
    },
  },
  body: {
    type: "object",
    required: ["customerId", "products", "totalPrice"],
    properties: {
      customerId: { type: "string" },
      products: {
        type: "array",
        items: {
          type: "object",
          properties: {
            id: { type: "string" },
            quantity: { type: "number" },
          },
        },
      },
      totalPrice: { type: "number" },
    },
  },
};

export const getSalesSchema = {
  queryString: {
    type: "object",
    properties: {
      year: { type: "number" },
      month: { type: "number" },
    },
  },
  response: {
    200: {
      type: "object",
      properties: {
        totalSales: { type: "number" },
        result: {
          type: "array",
          items: {
            type: "object",
            properties: {
              _id: { type: "string" },
              customer: {
                type: "object",
                properties: {
                  _id: { type: "string" },
                  name: { type: "string" },
                  email: { type: "string" },
                },
              },
              products: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    _id: { type: "string" },
                    name: { type: "string" },
                    price: { type: "number" },
                    category: { type: "string" },
                    quantity: { type: "number" },
                  },
                },
              },
              totalPrice: { type: "number" },
              sale_date: { type: "string" },
            },
          },
        },
      },
    },
  },
};
