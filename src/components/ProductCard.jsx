import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { addToCart } from "../api/CartApi";

function ProductCard({ product }) {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleAdd = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    await addToCart(product.id, 1);
    alert("Added to cart");
  };

  const handlePayNow = () => {
    if (!user) {
      navigate("/login");
      return;
    }

    navigate("/cart");
  };

  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <button onClick={handleAdd}>Add to Cart</button>
      <button onClick={handlePayNow}>Pay Now</button>
    </div>
  );
}