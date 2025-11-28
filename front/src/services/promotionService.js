import api from "@/api/api";

// Aplicar promoção
export async function applyPromotion(produto_id, desconto_percentual) {
  const res = await api.post("/promotions", {
    produto_id,
    desconto_percentual,
  });
  return res.data;
}

// Remover promoção
export async function removePromotion(id) {
  const res = await api.delete(`/promotions/${id}`);
  return res.data;
}
