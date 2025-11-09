import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import 'bootstrap/dist/css/bootstrap.min.css';

const Login = () => {
  const [email, setEmail] = useState('seu@email.com');
  const [password, setPassword] = useState('admin123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    
    if (email && password) {
      setLoading(true);
      try {
        await authService.login(email, password);
        navigate('/dashboard');
      } catch (error) {
        setError('Email ou senha inválidos');
        setLoading(false);
      }
    } else {
      setError('Por favor, preencha todos os campos');
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center"
         style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <div className="card shadow-lg border-0" style={{ maxWidth: '450px', width: '100%' }}>
        <div className="card-body p-5">
          <div className="text-center mb-4">
            <i className="bi bi-truck text-primary" style={{ fontSize: '3rem' }}></i>
            <h2 className="mt-3 fw-bold">Sistema de Gestão</h2>
            <p className="text-muted">Faça login para continuar</p>
          </div>

          {error && (
            <div className="alert alert-danger" role="alert">
              <i className="bi bi-exclamation-triangle me-2"></i>
              {error}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label htmlFor="email" className="form-label fw-semibold">
                <i className="bi bi-envelope me-2"></i>Email
              </label>
              <input
                type="email"
                className="form-control form-control-lg"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Digite seu email"
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="password" className="form-label fw-semibold">
                <i className="bi bi-lock me-2"></i>Senha
              </label>
              <input
                type="password"
                className="form-control form-control-lg"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Digite sua senha"
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg w-100 fw-semibold"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Entrando...
                </>
              ) : (
                <>
                  <i className="bi bi-box-arrow-in-right me-2"></i>
                  Entrar
                </>
              )}
            </button>
          </form>

          <div className="text-center mt-3">
            <small className="text-muted">
              Primeiro acesso?{' '}
              <a href="/first-user" className="text-decoration-none">
                Criar primeiro usuário
              </a>
            </small>
          </div>

          <div className="text-center mt-2">
            <small className="text-muted">
              <a href="/debug-auth" className="text-decoration-none">
                <i className="bi bi-bug me-1"></i>
                Debug de Autenticação
              </a>
            </small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
