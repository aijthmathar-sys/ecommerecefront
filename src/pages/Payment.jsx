import { useLocation, useNavigate } from "react-router-dom";
import API from "../api/axios";

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();

  const { orderId, amount } = location.state || {};

  const handlePayment = async () => {
    try {
      // 1️⃣ Create Razorpay Order
      const res = await API.post(`/api/payment/create/${orderId}`);

      const razorpayOrderId = res.data;

      const options = {
        key: "rzp_test_SHXrwU9A3laLQi", 
        amount: amount * 100,
        currency: "INR",
        name: "My Ecommerce",
        description: "Order Payment",
        order_id: razorpayOrderId,

        handler: async function (response) {
          await API.post(
            "/api/payment/verify",
            null,
            {
              params: {
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
              },
            }
          );

          alert("Payment Successful ✅");
          navigate("/orders");
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (error) {
      console.log(error);
      alert("Payment Failed ❌");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Payment Page</h2>
      <p>Order ID: {orderId}</p>
      <p>Total Amount: ₹{amount}</p>

      <button
        onClick={handlePayment}
        style={{
          background: "blue",
          color: "white",
          padding: "10px 20px",
          border: "none",
          cursor: "pointer",
        }}
      >
        Proceed to Pay
      </button>
    </div>
  );
}

export default Payment;