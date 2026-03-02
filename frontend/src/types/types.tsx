export type customer = {
  _id: string;
  name: string;
  email: string;
};

export type product = {
  _id: string;
  name: string;
  price: number;
  category: string;
};

type saleProduct = product & {
  quantity: number;
};

export type sales = {
  _id: string;
  customer: customer;
  products: saleProduct[];
  totalPrice: number;
  saleDate: Date;
};

export type summary = {
  totalProducts: number;
  totalCustomers: number;
  totalSales: number;
};
