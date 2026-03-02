export const createCustomerSchema = {
  response: {
    200: {
      type: "object",
      properties: {
        acknowledged: { type: "boolean" },
        insertedId: { type: "string" },
      },
    },
  },
  body: {
    type: "object",
    required: ["name", "email"],
    properties: {
      name: { type: "string" },
      email: { type: "string" },
    },
  },
};

export const updateCustomerSchema = {
  response: {
    200: {
      type: "object",
      properties: {
        customerId: { type: "string" },
        name: { type: "string" },
        email: { type: "string" },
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
    required: ["name", "email"],
    properties: {
      name: { type: "string" },
      email: { type: "string" },
    },
  },
};

export const getCustomersSchema = {
  response: {
    200: {
      type: "array",
      items: {
        type: "object",
        properties: {
          _id: { type: "string" },
          name: { type: "string" },
          email: { type: "string" },
        },
      },
    },
  },
};
