import { SquareArrowLeft, Trash } from "lucide-react";
import type { product } from "../types/types";
import { useEffect, useState } from "react";
import { axiosInstance } from "../lib/axios";
import { capitalize } from "../lib/lib";
import { useCustomer } from "../context/CustomerProvider";

type CartItem = product & {
  quantity: number;
};

const BuyProducts = () => {
  const { selectedCustomer, unselect } = useCustomer();
  const [products, setProducts] = useState<product[]>([]);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [cart, setCart] = useState<CartItem[]>([]);

  const groupedProducts = products.reduce(
    (acc, product) => {
      if (!acc[product.category]) {
        acc[product.category] = [];
      }

      acc[product.category].push(product);

      return acc;
    },
    {} as Record<string, typeof products>,
  );

  const totalCost = cart.reduce((acc, item) => {
    return acc + item.price * item.quantity;
  }, 0);

  useEffect(() => {
    const fetchProducts = async () => {
      const result = await axiosInstance.get("/products");

      const data = await result.data;
      setProducts(data);
    };

    fetchProducts();
  }, []);

  const handleAddQuantity = (productId: string, qty: number) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: qty,
    }));
  };

  const addToCart = (product: product) => {
    const quantity = quantities[product._id];

    if (!quantity) return;

    setQuantities((prev) => ({ ...prev, [product._id]: 0 }));
    setCart((prev) => {
      const exist = prev.find((item) => item._id === product._id);

      if (exist) {
        return prev.map((item) => {
          if (item._id === product._id) return { ...item, quantity: item.quantity + quantity };
          return { ...item };
        });
      }

      return [...prev, { ...product, quantity }];
    });
  };

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    if (cart.length === 0) return;

    const saleData = {
      customerId: selectedCustomer?._id,
      products: cart.map((item) => ({ id: item._id, quantity: item.quantity })),
      totalPrice: totalCost,
    };

    const result = await axiosInstance.post("/sales/record", saleData);

    const message = await result.data?.message;

    alert(message);
    setCart([]);
  };

  return (
    <div className="relative p-4 flex flex-col h-screen">
      <button onClick={unselect} className="btn btn-error absolute left-2 top-2">
        <SquareArrowLeft />
      </button>
      <h1 className="text-4xl font-bold text-center mb-4">Buy Products</h1>
      <div className="grid grid-cols-2 gap-8 flex-1 min-h-0">
        <div className="overflow-auto">
          {Object.entries(groupedProducts).map(([category, items]) => (
            <div key={category}>
              <h3 className="text-2xl font-medium mb-2">{capitalize(category)}</h3>
              <div className="grid grid-cols-3 gap-4 mb-5">
                {items.map((product) => (
                  <div key={product._id} className="card card-border bg-base-200 w-full">
                    <div className="card-body">
                      <h2 className="card-title">{product.name}</h2>
                      <p>Price: ${product.price}</p>
                      <input
                        type="number"
                        className="input"
                        placeholder="Quantity"
                        value={quantities[product._id] || ""}
                        min={1}
                        onChange={(e) => handleAddQuantity(product._id, Number(e.target.value))}
                      />
                      <button className="btn btn-sm btn-success" onClick={() => addToCart(product)}>
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="p-4">
          <h3 className="text-2xl font-medium mb-2">Cart:</h3>
          <div className="card card-border bg-base-100 flex flex-col max-h-100 overflow-auto p-5">
            {cart.map((item, index) => (
              <div key={index} className="card card-border bg-base-300 w-full relative">
                <div className="card-body">
                  <h2 className="card-title">
                    {item.name} x {item.quantity}
                  </h2>
                  <p>${item.price * item.quantity}</p>
                  <button
                    onClick={() => setCart((prev) => prev.filter((_, i) => i !== index))}
                    className="absolute top-2 right-2 btn btn-error btn-circle translate-x-1/2 -translate-y-1/2"
                  >
                    <Trash />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <h4 className="text-xl font-medium my-4">Total: $ {totalCost}</h4>
          <form onSubmit={handleSubmit}>
            <button className="btn btn-success" type="submit">
              Check Out
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BuyProducts;
