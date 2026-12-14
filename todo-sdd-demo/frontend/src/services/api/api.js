import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000",
});

// Transforma qualquer erro da API em um Error com a mensagem enviada pelo backend.
function toFriendlyError(error) {
  const message = error.response?.data?.message || "Erro de conexão com o servidor";
  return Promise.reject(new Error(message));
}

api.interceptors.response.use((response) => response, toFriendlyError);

export default api;
