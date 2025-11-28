import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// 📌 Recupera token do localStorage (evitando JSON inválido ou "undefined")
const rawToken = localStorage.getItem("token");
const token = rawToken && rawToken !== "undefined" ? rawToken : null;

// Se existir token válido, adiciona na requisição
if (token) {
  api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

// 🔐 Atualiza ou remove token do Axios + localStorage
export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    localStorage.setItem("token", token);
  } else {
    delete api.defaults.headers.common["Authorization"];
    localStorage.removeItem("token");
  }
};

// 🔄 Interceptor para requisições — adiciona token sempre que mudar
api.interceptors.request.use(
  (config) => {
    const storedToken = localStorage.getItem("token");

    if (storedToken && storedToken !== "undefined") {
      config.headers.Authorization = `Bearer ${storedToken}`;
    } else {
      delete config.headers.Authorization;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
