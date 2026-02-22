import { useEffect, useState } from "react";
import API from "../api/axios";

function OrderHistory() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    API.get(`/api/order/my`)
      .then((res) => setOrders(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-50 to-gray-200 py-16 px-6">

      <div className="max-w-5xl mx-auto">

        <h2 className="text-4xl font-bold mb-12 text-center">
          My Orders 📦
        </h2>

        {orders.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-10 text-center">
            <p className="text-gray-600 text-lg">
              No orders found
            </p>
          </div>
        ) : (
          <div className="space-y-8">

            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-2xl shadow-md p-8
                           hover:shadow-2xl transition duration-300"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">

                  <h4 className="text-xl font-semibold">
                    Order ID: #{order.id}
                  </h4>

                  <span className={`px-4 py-1 rounded-full text-sm font-medium
                    ${
                      order.status === "DELIVERED"
                        ? "bg-green-100 text-green-700"
                        : order.status === "PENDING"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">

                  <p>
                    <span className="font-medium">Order Date:</span>{" "}
                    {order.orderDate}
                  </p>

                  <p>
                    <span className="font-medium">Total Amount:</span>{" "}
                    ₹{order.totalAmount}
                  </p>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}

export default OrderHistory;
