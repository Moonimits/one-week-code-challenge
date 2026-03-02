import { useEffect, useState } from "react";
import { axiosInstance } from "../../lib/axios";
import { capitalize } from "../../lib/lib";
import { PenBox, Trash2 } from "lucide-react";
import type { product } from "../../types/types";

const ProductList = () => {
  const [formData, setFormData] = useState({ name: "", price: 0, category: "" });
  const [toUpdateData, setToUpdateData] = useState({ _id: "", name: "", price: 0, category: "" });
  const [products, setProducts] = useState<product[]>([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const result = await axiosInstance.get("/products");

    const data = await result.data;
    setProducts(data);
  };

  const handleDelete = async (_id: string) => {
    const response = await axiosInstance.delete(`/products/delete/${_id}`);

    const message = await response.data?.message;

    alert(message);
    fetchProducts();
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();

    const response = await axiosInstance.put(`/products/update/${toUpdateData._id}`, toUpdateData);

    const message = await response.data?.message;
    alert(message);

    setToUpdateData({ _id: "", category: "", name: "", price: 0 });
    fetchProducts();
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();

    const response = await axiosInstance.post("/products/create", formData);

    const message = await response.data?.message;
    alert(message);

    setFormData({ name: "", category: "", price: 0 });
    fetchProducts();
  };

  return (
    <>
      <h3 className="mb-2">Total Products: {products.length}</h3>
      <form onSubmit={handleCreate} className="mb-2 flex gap-2">
        <input
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          type="text"
          placeholder="New Product Name"
          className="input"
          required
        />
        <input
          onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
          type="number"
          placeholder="New Product Price"
          className="input"
          required
        />
        <select onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="select" required>
          <option value="">Select category</option>
          <option value="technology">Technology</option>
          <option value="clothing">Clothing</option>
          <option value="books">Books</option>
        </select>
        <button type="submit" className="btn btn-success">
          Submit
        </button>
      </form>
      <div className="max-h-130 overflow-y-auto">
        <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Price</th>
                <th>Category</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product, index) => (
                <tr key={product._id}>
                  <td>{index + 1}</td>
                  <td>{product.name}</td>
                  <td>${product.price}</td>
                  <td>{capitalize(product.category)}</td>
                  <td>
                    <button onClick={() => handleDelete(product._id)} className="btn btn-error btn-sm">
                      <Trash2 />
                    </button>
                    <button onClick={() => setToUpdateData(product)} className="btn btn-success btn-sm">
                      <PenBox />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {toUpdateData._id && (
        <>
          <div className="mt-3">Update Form:</div>
          <form onSubmit={handleUpdate} className="mb-2 flex gap-2">
            <input
              onChange={(e) => setToUpdateData({ ...toUpdateData, name: e.target.value })}
              type="text"
              placeholder="New Product Name"
              className="input"
              value={toUpdateData.name}
              required
            />
            <input
              onChange={(e) => setToUpdateData({ ...toUpdateData, price: Number(e.target.value) })}
              type="number"
              placeholder="New Product Price"
              className="input"
              value={toUpdateData.price}
              required
            />
            <select
              onChange={(e) => setToUpdateData({ ...toUpdateData, category: e.target.value })}
              className="select"
              value={toUpdateData.category}
              required
            >
              <option value="">Select category</option>
              <option value="technology">Technology</option>
              <option value="clothing">Clothing</option>
              <option value="books">Books</option>
            </select>
            <button type="submit" className="btn btn-success">
              Submit
            </button>
            <button onClick={() => setToUpdateData({ _id: "", category: "", name: "", price: 0 })} className="btn btn-error">
              Cancel
            </button>
          </form>
        </>
      )}
    </>
  );
};

export default ProductList;
