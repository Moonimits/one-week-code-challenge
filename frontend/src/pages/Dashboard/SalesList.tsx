import { useEffect, useState } from "react";
import { axiosInstance } from "../../lib/axios";
import type { sales } from "../../types/types";

const SalesLists = () => {
  const [sales, setSales] = useState<{ result: sales[]; totalSales: number }>({ result: [], totalSales: 0 });
  useEffect(() => {
    const fetchSales = async () => {
      const result = await axiosInstance.get("/sales");

      const data = await result.data;
      setSales(data);
    };

    fetchSales();
  }, []);

  return (
    <>
      <h3 className="mb-2">Total Sales Records: {sales.result.length}</h3>
      <div className="max-h-140 overflow-y-auto">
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
                  <tr key={index++}>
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

export default SalesLists;
