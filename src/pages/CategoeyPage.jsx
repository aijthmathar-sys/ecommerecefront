import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";

function CategoryPage() {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const res = await API.get(`/api/products?category=${category}`);
      setProducts(res.data.content || res.data);
    } catch (err) {
      console.error("Error fetching category products", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [category]);

  if (loading) return <h3 style={{ padding: "20px" }}>Loading...</h3>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{category} Products</h2>

      {products.length === 0 ? (
        <p>No products found in this category</p>
      ) : (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
          marginTop: "20px"
        }}>
          {products.map((product) => (
            <div key={product.id} style={{
              border: "1px solid #ddd",
              padding: "15px",
              borderRadius: "10px"
            }}>
              <img
                src={product.imageurl}
                alt={product.name}
                style={{ width: "100%", height: "200px", objectFit: "cover" }}
              />
              <h4>{product.name}</h4>
              <p>{product.description}</p>
              <h3>₹ {product.price}</h3>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CategoryPage;