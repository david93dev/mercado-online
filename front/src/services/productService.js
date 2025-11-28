import api from "@/api/api";

// Buscar todos os produtos
export async function getProducts() {
  const res = await api.get("/products");
  return res.data;
}

// Criar produto
export async function createProduct(produto) {
  const res = await api.post("/products", produto);
  return res.data;
}

// Atualizar produto
export async function updateProduct(id, produto) {
  const res = await api.put(`/products/${id}`, produto);
  return res.data;
}

// Remover produto
export async function deleteProduct(id) {
  const res = await api.delete(`/products/${id}`);
  return res.data;
}
