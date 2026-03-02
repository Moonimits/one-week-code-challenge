import { Navigate, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Dashboard/Home";
import ProductList from "./pages/Dashboard/ProductList";
import CustomerList from "./pages/Dashboard/CustomerList";
import SalesLists from "./pages/Dashboard/SalesList";
import SelectCustomer from "./pages/SelectCustomer";
import BuyProducts from "./pages/BuyProducts";
import { useCustomer } from "./context/CustomerProvider";

function App() {
  const { selectedCustomer } = useCustomer();

  return (
    <Routes>
      <Route path="/" element={!selectedCustomer?._id ? <SelectCustomer /> : <Navigate to={"/buy-products"} />} />
      <Route path="/buy-products" element={selectedCustomer?._id ? <BuyProducts /> : <Navigate to={"/"} />} />

      <Route path="/dashboard" element={<Dashboard />}>
        <Route path="" element={<Home />} />
        <Route path="products" element={<ProductList />} />
        <Route path="customers" element={<CustomerList />} />
        <Route path="sales" element={<SalesLists />} />
      </Route>
    </Routes>
  );
}

export default App;
