import api from "./axios";

/**
 * Create payment order (Razorpay order create)
 */
export const createPaymentOrder = (amount) =>
  api.post("/api/payment/create-order", { amount });

/**
 * Verify payment after success
 */
export const verifyPayment = (paymentData) =>
  api.post("/api/payment/verify", paymentData);

/**
 * Get payment history (optional)
 */
export const getMyPayments = () =>
  api.get("/api/payment/history");