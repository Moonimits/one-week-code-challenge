export const createProductSchema = {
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
    required: ["name", "price", "category"],
    properties: {
      name: { type: "string" },
      price: { type: "number" },
      category: { type: "string" },
    },
  },
};

export const updateProductSchema = {
  response: {
    200: {
      type: "object",
      properties: {
        result: {
          type: "object",
          properties: {
            _id: { type: "string" },
            name: { type: "string" },
            price: { type: "number" },
            category: { type: "string" },
          },
        },
        message: { type: "string" },
      },
    },
  },
  params: {
    type: "object",
    required: ["id"],
    properties: {
      id: { type: "string" },
    },
  },
  body: {
    type: "object",
    required: ["name", "price", "category"],
    properties: {
      name: { type: "string" },
      price: { type: "number" },
      category: { type: "string" },
    },
  },
};

export const deleteProductSchema = {
  response: {
    200: {
      type: "object",
      properties: {
        result: {
          type: "object",
          properties: {
            acknowledged: { type: "boolean" },
            deletedCount: { type: "number" },
          },
        },
        message: { type: "string" },
      },
    },
  },
  params: {
    type: "object",
    required: ["id"],
    properties: {
      id: { type: "string" },
    },
  },
};

export const getProductsSchema = {
  response: {
    200: {
      type: "array",
      items: {
        type: "object",
        properties: {
          _id: { type: "string" },
          name: { type: "string" },
          price: { type: "number" },
          category: { type: "string" },
        },
      },
    },
  },
};
