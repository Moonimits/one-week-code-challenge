import { useEffect, useState } from "react";
import { axiosInstance } from "../lib/axios";
import type { customer } from "../types/types";
import { useCustomer } from "../context/CustomerProvider";

const SelectCustomer = () => {
  const { setSelectedCustomer } = useCustomer();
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
    <div className="p-4">
      <h1 className="text-4xl font-bold text-center mb-4">Select a Customer Account</h1>
      <div className="grid grid-cols-3 gap-4">
        {customers.map((customer) => (
          <button className="text-left cursor-pointer" key={customer._id} onClick={() => setSelectedCustomer(customer)}>
            <div className="card card-border bg-secondary w-full">
              <div className="card-body">
                <h2 className="card-title">Name: {customer.name}</h2>
                <p>{customer.email}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SelectCustomer;
