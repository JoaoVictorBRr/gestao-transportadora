import axios from "./axiosConfig";

const API_URL = "http://localhost:8080/api/auth";

const authService = {
  login: async (username, password) => {
    try {
      console.log('=== ENVIANDO LOGIN ===');
      console.log('Username:', username);
      console.log('Password length:', password?.length);
      
      // Spring Security espera os dados como form data
      const formData = new URLSearchParams();
      formData.append('username', username);
      formData.append('password', password);
      
      console.log('FormData:', formData.toString());

      const response = await axios.post(`${API_URL}/login`, formData, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        }
      });
      
      // Após login bem-sucedido, busca os dados do usuário
      try {
        const userResponse = await axios.get(`${API_URL}/check`);
        if (userResponse.data && userResponse.data.authenticated) {
          localStorage.setItem('user', JSON.stringify(userResponse.data));
        }
      } catch (error) {
        console.error('Erro ao buscar dados do usuário:', error);
      }
      
      return response.data;
    } catch (error) {
      console.error("Erro ao fazer login:", error);
      throw error;
    }
  },

  logout: async () => {
    try {
      const response = await axios.post(`${API_URL}/logout`);
      // Remove os dados do usuário do localStorage
      localStorage.removeItem('user');
      return response.data;
    } catch (error) {
      console.error("Erro ao fazer logout:", error);
      // Remove os dados mesmo se houver erro
      localStorage.removeItem('user');
      throw error;
    }
  },

  checkAuth: async () => {
    try {
      const response = await axios.get(`${API_URL}/check`);
      return response.data;
    } catch (error) {
      console.error("Erro ao verificar autenticação:", error);
      return { authenticated: false };
    }
  },

  getCurrentUser: () => {
    try {
      const userStr = localStorage.getItem('user');
      return userStr ? JSON.parse(userStr) : null;
    } catch (error) {
      console.error("Erro ao recuperar usuário:", error);
      return null;
    }
  }
};

export default authService;
