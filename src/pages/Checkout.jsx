import { useEffect, useState } from "react";
import { getCart } from "../api/CartApi";
import { createPaymentOrder } from "../api/paymentApi";

function Checkout() {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    getCart().then(res => {
      setCart(res.data);
      const sum = res.data.reduce(
        (acc, item) => acc + item.product.price * item.quantity,
        0
      );
      setTotal(sum);
    });
  }, []);

  const handlePayment = async () => {
    const order = await createPaymentOrder(total);

    const options = {
      key: "YOUR_RAZORPAY_KEY",
      amount: order.data.amount,
      currency: "INR",
      name: "My Ecommerce",
      order_id: order.data.id,
      handler: function (response) {
        alert("Payment Successful");
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div>
      <h2>Checkout</h2>

      {cart.map(item => (
        <div key={item.id}>
          {item.product.name} - {item.quantity}
        </div>
      ))}

      <h3>Total: ₹{total}</h3>
      <button onClick={handlePayment}>Pay Now</button>
    </div>
  );
}

export default Checkout;