import { useEffect, useState } from "react";
import {
  getAllProducts,
  addProduct,
  deleteProduct,
  updateProduct
} from "../api/productApi";

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    price: "",
    stock: "",
    description: "",
    imageurl: ""
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await getAllProducts();
    setProducts(res.data.content || []);
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    await addProduct(form);
    resetForm();
    fetchProducts();
  };

  const handleEdit = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      price: product.price,
      stock: product.stock,
      description: product.description,
      imageurl: product.imageurl
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    await updateProduct(editingId, form);
    setEditingId(null);
    resetForm();
    fetchProducts();
  };

  const handleDelete = async (id) => {
    await deleteProduct(id);
    fetchProducts();
  };

  const resetForm = () => {
    setForm({
      name: "",
      price: "",
      stock: "",
      description: "",
      imageurl: ""
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-50 to-gray-200 p-8">

      <h2 className="text-4xl font-bold mb-10 text-center">
        Admin Dashboard
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-7xl mx-auto">

        {/* LEFT SIDE – FORM */}
        <div className="bg-white rounded-2xl shadow-xl p-8">

          <h3 className="text-2xl font-semibold mb-6">
            {editingId ? "Update Product" : "Add Product"}
          </h3>

          <form onSubmit={editingId ? handleUpdate : handleAdd} className="space-y-4">

            <input
              placeholder="Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-black outline-none"
            />

            <input
              placeholder="Price"
              type="number"
              value={form.price}
              onChange={(e) =>
                setForm({ ...form, price: e.target.value })
              }
              className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-black outline-none"
            />

            <input
              placeholder="Stock"
              type="number"
              value={form.stock}
              onChange={(e) =>
                setForm({ ...form, stock: e.target.value })
              }
              className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-black outline-none"
            />

            <input
              placeholder="Image URL"
              value={form.imageurl}
              onChange={(e) =>
                setForm({ ...form, imageurl: e.target.value })
              }
              className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-black outline-none"
            />

            <textarea
              placeholder="Description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-black outline-none"
            />

            <div className="flex gap-4">
              <button
                type="submit"
                className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition"
              >
                {editingId ? "Update" : "Add"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    resetForm();
                  }}
                  className="bg-gray-400 text-white px-6 py-2 rounded-lg hover:bg-gray-500 transition"
                >
                  Cancel
                </button>
              )}
            </div>

          </form>
        </div>

        {/* RIGHT SIDE – PRODUCT LIST */}
        <div className="bg-white rounded-2xl shadow-xl p-8">

          <h3 className="text-2xl font-semibold mb-6">
            Products
          </h3>

          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">

            {products.map((p) => (
              <div
                key={p.id}
                className="border border-gray-200 rounded-xl p-4 flex justify-between items-center shadow-sm hover:shadow-md transition"
              >
                <div>
                  <p className="font-semibold">{p.name}</p>
                  <p className="text-sm text-gray-600">
                    ₹{p.price} | Stock: {p.stock}
                  </p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => handleEdit(p)}
                    className="bg-blue-500 text-white px-4 py-1 rounded-lg hover:bg-blue-600 transition text-sm"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(p.id)}
                    className="bg-red-500 text-white px-4 py-1 rounded-lg hover:bg-red-600 transition text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}

          </div>

        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;