import { apiClient } from "./client";
import { ProductTypes } from "../../constants/types";


export type CreateProductDto = { name: string; price: number; description?: string; category?: string; imageUrl?: string };
export type UpdateProductDto = Partial<CreateProductDto>;

export const getProducts = async ()  => {
  const res = await apiClient.get<ProductTypes[]>("/products");
  return res.data;
}

export const createProduct = async (body: CreateProductDto) => {
  const res = await apiClient.post<ProductTypes>("/products/createProduct", body);
  return res.data;
}

export const updateProduct = async (id: string, body: UpdateProductDto) => {
  console.log('Frontend - Updating product with ID:', id); // デバッグ追加
  const res = await apiClient.put<ProductTypes>(`/products/updateProduct/${id}`, body);
  return res.data;
}

export const deleteProduct = async (id: string) => {
  console.log('Product ID:',id); // デバッグ追加
  await apiClient.delete<void>(`/products/deleteProduct/${id}`);
}