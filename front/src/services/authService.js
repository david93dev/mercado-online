import api, { setAuthToken } from "@/api/api";

export async function loginAPI(email, senha) {
  try {
    const response = await api.post("/auth/login", {
      email,
      senha,
    });

    const { token, user } = response.data;

    if (!token || !user) {
      throw new Error("Resposta inválida do servidor");
    }

    // Salva token globalmente
    setAuthToken(token);

    // Retorna os dois como o Login.jsx espera
    return { token, user };
  } catch (error) {
    console.error("Erro no loginAPI:", error);
    throw error;
  }
}
