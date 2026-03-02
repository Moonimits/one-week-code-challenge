import { useEffect, useState } from "react";
import { axiosInstance } from "../../lib/axios";
import type { sales, summary } from "../../types/types";

const Home = () => {
  const [sales, setSales] = useState<{ result: sales[]; totalSales: number }>({ result: [], totalSales: 0 });
  const [summary, setSummary] = useState<summary>();

  useEffect(() => {
    const fetchSummary = async () => {
      const result = await axiosInstance.get("/dashboard/summary");

      const data = await result.data;

      setSummary(data);
    };

    const fetchSales = async () => {
      const monthToday = new Date().getMonth() + 1;
      console.log(monthToday);
      const result = await axiosInstance.get(`/sales?month=${monthToday}`);

      const data = await result.data;
      setSales(data);
    };

    fetchSales();

    fetchSummary();
  }, []);

  const date = new Date();

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="card card-border bg-primary w-full">
          <div className="card-body">
            <h2 className="card-title">Total Customer:</h2>
            <p>{summary?.totalCustomers}</p>
          </div>
        </div>
        <div className="card card-border bg-secondary w-full">
          <div className="card-body">
            <h2 className="card-title">Total Products:</h2>
            <p>{summary?.totalProducts}</p>
          </div>
        </div>
        <div className="card card-border bg-accent w-full">
          <div className="card-body">
            <h2 className="card-title">Total Sales: Year-{date.getFullYear()}</h2>
            <p>${summary?.totalSales}</p>
          </div>
        </div>
      </div>
      <h3 className="mb-2">Total Sales Records: {sales.result.length}</h3>
      <div className="max-h-100 overflow-y-auto">
        <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
          <table className="table">
            {/* head */}
            <thead className="text-center">
              <tr>
                <th rowSpan={2}>#</th>
                <th rowSpan={2} className="border-r border-base-content/5">
                  Customer
                </th>
                <th colSpan={4}>Products</th>
                <th rowSpan={2} className="border-l border-base-content/5">
                  Total Cost
                </th>
              </tr>
              <tr>
                <th>Name</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Category</th>
              </tr>
            </thead>
            <tbody className="text-center">
              {sales.result.map((sale, index) =>
                sale.products.map((product, productIndex) => (
                  <tr>
                    {productIndex === 0 && (
                      <>
                        <td rowSpan={sale.products.length}>{index + 1}</td>
                        <td rowSpan={sale.products.length} className="border-r border-base-content/5">
                          {sale.customer.name}
                        </td>
                      </>
                    )}

                    <td>{product.name}</td>
                    <td>{product.price}</td>
                    <td>{product.quantity}</td>
                    <td>{product.category}</td>

                    {productIndex === 0 && (
                      <td rowSpan={sale.products.length} className="border-l border-base-content/5">
                        {sale.totalPrice}
                      </td>
                    )}
                  </tr>
                )),
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Home;
