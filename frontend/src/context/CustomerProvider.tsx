import React, { createContext, useContext, useState } from "react";
import type { customer } from "../types/types";

type CustomerContextProvider = {
  selectedCustomer: customer | null;
  setSelectedCustomer: (customer: customer) => void;
  unselect: () => void;
};

type props = {
  children: React.ReactNode;
};

const CustomerContext = createContext<CustomerContextProvider | undefined>(undefined);

export const useCustomer = () => {
  const context = useContext(CustomerContext);

  if (!context) {
    throw new Error("useCustomer must be within a CustomerProvider");
  }

  return context;
};

export const CustomerProvider = ({ children }: props) => {
  const [selectedCustomer, setSelectedCustomer] = useState<customer>({ _id: "", email: "", name: "" });

  const unselect = () => {
    setSelectedCustomer({ _id: "", email: "", name: "" });
  };

  return <CustomerContext.Provider value={{ selectedCustomer, setSelectedCustomer, unselect }}>{children}</CustomerContext.Provider>;
};
