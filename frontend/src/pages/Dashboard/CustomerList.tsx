import { useEffect, useState } from "react";
import { axiosInstance } from "../../lib/axios";
import type { customer } from "../../types/types";

const CustomerList = () => {
  const [customers, setCustomers] = useState<customer[]>([]);

  useEffect(() => {
    const fetchCustomers = async () => {
      const result = await axiosInstance.get("/customers");

      const data = await result.data;
      setCustomers(data);
    };

    fetchCustomers();
  }, []);

  return (
    <>
      <h3 className="mb-2">Total Customers: {customers.length}</h3>
      <div className="max-h-100 overflow-y-auto">
        <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer, index) => (
                <tr key={customer._id}>
                  <td>{index + 1}</td>
                  <td>{customer.name}</td>
                  <td>{customer.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default CustomerList;
