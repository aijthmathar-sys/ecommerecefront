import api from "./axios";

// Get all products
export const getAllProducts = (page = 0, size = 5, category = "") => {
  let url = `/api/products?page=${page}&size=${size}`;
  if (category) {
    url += `&category=${category}`;
  }
  return api.get(url);
};

// Add product (Admin)
export const addProduct = (data) =>
  api.post("/api/products", data);

// Update product
export const updateProduct = (id, data) =>
  api.put(`/api/products/${id}`, data);

// Delete product
export const deleteProduct = (id) =>
  api.delete(`/api/products/${id}`);

// 🔍 Search products
export const searchProducts = (keyword, page = 0, size = 5) =>
  api.get(
    `/api/products/search?keyword=${keyword}&page=${page}&size=${size}`
  );