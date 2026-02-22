import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  const fetchCart = () => {
    API.get("/cart")
      .then((res) => {
        setCartItems(res.data.cartItems || []);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const removeItem = async (productId) => {
    try {
      await API.delete(`/cart/remove?productId=${productId}`);
      fetchCart();
    } catch (err) {
      console.log(err);
    }
  };

  const updateQty = async (productId, change) => {
    try {
      await API.put(`/cart/update?productId=${productId}&change=${change}`);
      fetchCart();
    } catch (err) {
      console.log(err);
    }
  };

  const total = cartItems.reduce(
    (sum, item) =>
      sum +
      Number(item.product?.price ?? 0) *
        Number(item.quantity ?? item.quanity ?? 0),
    0
  );

  const handleCheckout = async () => {
    try {
      const res = await API.post("/api/order/place");
      const createdOrder = res.data;

      navigate("/payment", {
        state: {
          orderId: createdOrder.id,
          amount: createdOrder.totalAmount,
        },
      });
    } catch (err) {
      console.log(err);
      alert("Order creation failed ❌");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-50 to-gray-200 py-16 px-6">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold mb-12 text-center">
          Your Cart 🛒
        </h2>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-10 text-center">
            <p className="text-gray-600 text-lg">
              Cart is Empty
            </p>
          </div>
        ) : (
          <>
            <div className="space-y-6">

              {cartItems.map((item) => {
                const quantity =
                  item.quantity ?? item.quanity ?? 0;

                const subtotal =
                  Number(item.product?.price ?? 0) *
                  Number(quantity);

                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl shadow-md p-6
                               flex flex-col md:flex-row
                               md:justify-between md:items-center
                               hover:shadow-xl transition duration-300"
                  >
                    {/* LEFT SIDE */}
                    <div>
                      <h3 className="text-xl font-semibold mb-1">
                        {item.product?.name}
                      </h3>
                      <p className="text-gray-600 mb-2">
                        Price: ₹{item.product?.price}
                      </p>

                      <div className="flex items-center gap-4">

                        <button
                          onClick={() =>
                            updateQty(item.product.id, -1)
                          }
                          className="w-8 h-8 bg-gray-200 rounded-full
                                     hover:bg-gray-300 transition"
                        >
                          -
                        </button>

                        <span className="font-medium">
                          {quantity}
                        </span>

                        <button
                          onClick={() =>
                            updateQty(item.product.id, 1)
                          }
                          className="w-8 h-8 bg-gray-200 rounded-full
                                     hover:bg-gray-300 transition"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* RIGHT SIDE */}
                    <div className="mt-6 md:mt-0 text-right">
                      <p className="text-lg font-semibold mb-3">
                        Subtotal: ₹{subtotal}
                      </p>

                      <button
                        onClick={() =>
                          removeItem(item.product.id)
                        }
                        className="bg-red-500 text-white px-4 py-2 rounded-lg
                                   hover:bg-red-600 transition"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}

            </div>

            {/* TOTAL SECTION */}
            <div className="mt-12 bg-white rounded-2xl shadow-lg p-8 text-right">

              <h3 className="text-2xl font-bold mb-6">
                Total: ₹{total}
              </h3>

              <button
                onClick={handleCheckout}
                className="bg-green-600 text-white px-8 py-3 rounded-xl
                           hover:bg-green-700 transition duration-300
                           text-lg font-semibold"
              >
                Pay Now 💳
              </button>

            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default Cart;