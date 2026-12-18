import axios from "axios";
import type {
  CreateProductInput,
  ProductDetailResponse,
  ProductListResponse,
  ProductResponse,
  UpdateProductInput,
} from "@/types/product";

const baseURL = process.env.NEXT_PUBLIC_API_URL?.trim();

if (!baseURL || !/^https?:\/\//i.test(baseURL) || !URL.canParse(baseURL)) {
  throw new Error("NEXT_PUBLIC_API_URL must be a valid HTTP or HTTPS URL.");
}

const api = axios.create({
  baseURL,
  timeout: 10_000,
});

export async function getAllProducts(): Promise<ProductListResponse> {
  const { data } = await api.get<ProductListResponse>("/");
  return data;
}

export async function getSingleProduct(id: string): Promise<ProductDetailResponse> {
  const { data } = await api.get<ProductDetailResponse>(`/${encodeURIComponent(id)}`);
  return data;
}

export async function createProduct(body: CreateProductInput): Promise<ProductResponse> {
  const { data } = await api.post<ProductResponse>("/", body);
  return data;
}

export async function updateProduct(
  id: string,
  body: UpdateProductInput,
): Promise<ProductResponse> {
  const { data } = await api.patch<ProductResponse>(`/${encodeURIComponent(id)}`, body);
  return data;
}

export async function deleteProduct(id: string): Promise<void> {
  await api.delete<void>(`/${encodeURIComponent(id)}`);
}
