import api from "./axios";

export const getCart = () =>
  api.get("/cart");

export const addToCart = (productId, quantity = 1) =>{
  api.post("/cart/add", {
    productId: productId,
    quantity: quantity
  });
};

export const removeFromCart = (productId) =>
  api.delete("/cart/remove", {
    params: { productId },
  });