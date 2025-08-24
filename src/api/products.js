import { api } from "./client";

export const listProducts  = () => api.get("/products").then(r => r.data);
export const getProduct    = (id) => api.get(`/products/${id}`).then(r => r.data);
export const createProduct = (d)  => api.post("/products", d).then(r => r.data);
export const updateProduct = (id, d) => api.put(`/products/${id}`, d).then(r => r.data);
export const deleteProduct = (id) => api.delete(`/products/${id}`);
