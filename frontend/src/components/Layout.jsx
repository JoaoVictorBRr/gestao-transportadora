import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import authService from '../services/authService';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const Layout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const user = authService.getCurrentUser();
    setCurrentUser(user);
  }, []);

  const handleLogout = async () => {
    try {
      await authService.logout();
      navigate('/login');
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
      navigate('/login');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', width: '100%', margin: 0, padding: 0 }}>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
        <div className="container-fluid">
          <a className="navbar-brand fw-bold" href="#">
            <i className="bi bi-truck me-2"></i>
            Sistema de Gestão
          </a>
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <a 
                  className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}
                  href="#"
                  onClick={(e) => { e.preventDefault(); navigate('/dashboard'); }}
                >
                  <i className="bi bi-speedometer2 me-1"></i>
                  Dashboard
                </a>
              </li>
              <li className="nav-item">
                <a 
                  className={`nav-link ${location.pathname === '/employees' ? 'active' : ''}`}
                  href="#"
                  onClick={(e) => { e.preventDefault(); navigate('/employees'); }}
                >
                  <i className="bi bi-people-fill me-1"></i>
                  Profissionais
                </a>
              </li>
              <li className="nav-item">
                <a 
                  className={`nav-link ${location.pathname === '/trucks' ? 'active' : ''}`}
                  href="#"
                  onClick={(e) => { e.preventDefault(); navigate('/trucks'); }}
                >
                  <i className="bi bi-truck me-1"></i>
                  Caminhões
                </a>
              </li>
              <li className="nav-item">
                <a 
                  className={`nav-link ${location.pathname === '/trips' ? 'active' : ''}`}
                  href="#"
                  onClick={(e) => { e.preventDefault(); navigate('/trips'); }}
                >
                  <i className="bi bi-geo-alt me-1"></i>
                  Viagens
                </a>
              </li>
              <li className="nav-item">
                <a 
                  className={`nav-link ${location.pathname === '/merchandises' ? 'active' : ''}`}
                  href="#"
                  onClick={(e) => { e.preventDefault(); navigate('/merchandises'); }}
                >
                  <i className="bi bi-box-seam me-1"></i>
                  Mercadorias
                </a>
              </li>
              <li className="nav-item">
                <a 
                  className={`nav-link ${location.pathname === '/payments' ? 'active' : ''}`}
                  href="#"
                  onClick={(e) => { e.preventDefault(); navigate('/payments'); }}
                >
                  <i className="bi bi-cash-coin me-1"></i>
                  Pagamentos
                </a>
              </li>
              <li className="nav-item">
                <a 
                  className={`nav-link ${location.pathname === '/users' ? 'active' : ''}`}
                  href="#"
                  onClick={(e) => { e.preventDefault(); navigate('/users'); }}
                >
                  <i className="bi bi-person-circle me-1"></i>
                  Usuários
                </a>
              </li>
            </ul>
            <div className="d-flex align-items-center">
              <span className="navbar-text me-3">
                <i className="bi bi-person-circle me-2"></i>
                {currentUser?.name || currentUser?.email || 'Usuário'}
              </span>
              <button 
                className="btn btn-outline-light btn-sm" 
                onClick={handleLogout}
              >
                <i className="bi bi-box-arrow-right me-1"></i>
                Sair
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      <main style={{ flex: 1, width: '100%', overflow: 'auto', backgroundColor: '#f8f9fa', margin: 0, padding: 0 }}>
        {children}
      </main>
    </div>
  );
};

export default Layout;
