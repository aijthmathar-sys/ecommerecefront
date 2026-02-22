import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/axios";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate();
  const { category } = useParams();

  // 🔥 Load products when category changes
  useEffect(() => {
    if (category) {
      fetchProducts(category);
    }
  }, [category]);

  const fetchProducts = (selectedCategory) => {
    let url = "/api/products?page=0&size=10";

    if (selectedCategory && selectedCategory !== "ALL") {
      url = `/api/products/category/${selectedCategory}?page=0&size=10`;
    }

    API.get(url)
      .then((res) => {
        setProducts(res.data.content || res.data);
      })
      .catch((err) => console.log(err));
  };

  const handleSearch = () => {
    let url = `/api/products/search?keyword=${keyword}&page=0&size=10`;

    if (category && category !== "ALL") {
      url += `&category=${category}`;
    }

    API.get(url)
      .then((res) => {
        setProducts(res.data.content || res.data);
      })
      .catch((err) => console.log(err));
  };

  const handleAddToCart = async (id) => {
    try {
      await API.post("/cart/add", { productId: id, quantity: 1 });
      navigate("/cart");
    } catch {
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 py-16 px-6">

      {/* 🔍 SEARCH BAR */}
      <div className="max-w-6xl mx-auto mb-12">
        <div className="flex justify-center">
          <input
            type="text"
            placeholder="Search products..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="border border-gray-300 px-4 py-2 rounded-l-lg w-80
                       focus:outline-none focus:ring-2 focus:ring-black shadow-md"
          />
          <button
            onClick={handleSearch}
            className="bg-black text-white px-6 py-2 rounded-r-lg
                       hover:bg-gray-800 transition shadow-md"
          >
            Search
          </button>
        </div>
      </div>

      
      {!category && (
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            Shop By Category
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
            {["ELECTRONICS","DRESS","SHOES","WATCH","MOBILE","ALL"].map((cat) => (
              <div
                key={cat}
                onClick={() => navigate(`/products/${cat}`)}
                className="h-44 bg-white rounded-2xl border border-gray-200
                           shadow-lg flex justify-center items-center
                           cursor-pointer transition duration-300
                           hover:shadow-2xl hover:-translate-y-2"
              >
                <h3 className="text-lg font-semibold tracking-wide">
                  {cat}
                </h3>
              </div>
            ))}
          </div>
        </div>
      )}

      
      {category && (
        <div className="max-w-6xl mx-auto">

          <h3 className="text-3xl font-semibold text-center mb-10">
            {category} Products
          </h3>

          {products.length === 0 ? (
            <p className="text-center text-gray-700 text-lg">
              No products found
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl shadow-lg p-6
                             hover:shadow-2xl transition duration-300
                             hover:-translate-y-2"
                >
                  <h3 className="text-xl font-bold mb-2">
                    {product.name}
                  </h3>

                  <p className="text-gray-600 mb-3">
                    {product.description}
                  </p>

                  <p className="text-lg font-semibold mb-1">
                    ₹{product.price}
                  </p>

                  <p
                    className={`mb-4 ${
                      product.stock > 0
                        ? "text-green-600"
                        : "text-red-500"
                    }`}
                  >
                    {product.stock > 0
                      ? `In Stock: ${product.stock}`
                      : "Out of Stock"}
                  </p>

                  <button
                    onClick={() => handleAddToCart(product.id)}
                    disabled={product.stock === 0}
                    className="w-full bg-black text-white py-2 rounded-xl
                               hover:bg-gray-800 transition
                               disabled:bg-gray-400"
                  >
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          )}

        </div>
      )}

    </div>
  );
}

export default ProductList;