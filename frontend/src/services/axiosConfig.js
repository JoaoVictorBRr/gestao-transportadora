import axios from "axios";

// Configurar axios para sempre enviar credenciais (cookies de sessão)
axios.defaults.withCredentials = true;

// Interceptor para tratar erros de autenticação
axios.interceptors.response.use(
  response => response,
  error => {
    if (error.response && error.response.status === 401) {
      // Redirecionar para login se não autenticado
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default axios;
