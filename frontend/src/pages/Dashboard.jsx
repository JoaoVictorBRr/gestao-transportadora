import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import dashboardService from '../services/dashboardService';

const Dashboard = () => {
  const [metrics, setMetrics] = useState({
    totalEmployees: 0,
    totalTrucks: 0,
    totalTrips: 0,
    totalPayments: 0,
    totalMerchandises: 0,
    recentTrips: [],
    recentPayments: [],
    tripsData: [],
    paymentsData: []
  });
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    dateCreatedStart: '',
    dateCreatedEnd: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetchMetrics();
  }, []);

  const fetchMetrics = async () => {
    setLoading(true);
    try {
      const data = await dashboardService.getMetrics(filters);
      setMetrics(data);
    } catch (error) {
      console.error('Erro ao carregar métricas:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    fetchMetrics();
  };

  const handleClearFilters = () => {
    const clearedFilters = { dateCreatedStart: '', dateCreatedEnd: '' };
    setFilters(clearedFilters);
    // Recarregar métricas sem filtros
    setLoading(true);
    dashboardService.getMetrics(clearedFilters)
      .then(data => setMetrics(data))
      .catch(error => console.error('Erro ao carregar métricas:', error))
      .finally(() => setLoading(false));
  };

  // Cálculos de métricas
  const calculateTotalKm = () => {
    return metrics.tripsData.reduce((total, trip) => {
      const km = (trip.endKm || 0) - (trip.initialKm || 0);
      return total + (km > 0 ? km : 0);
    }, 0);
  };

  const calculateTotalFuel = () => {
    return metrics.tripsData.reduce((total, trip) => {
      return total + (trip.fuelUsedLiters || 0);
    }, 0);
  };

  const calculateTotalPaymentsValue = () => {
    return metrics.paymentsData.reduce((total, payment) => {
      return total + (payment.amount || 0);
    }, 0);
  };

  const getMonthlyTrips = () => {
    const monthCounts = {};
    metrics.tripsData.forEach(trip => {
      const date = new Date(trip.dateGo);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      monthCounts[monthKey] = (monthCounts[monthKey] || 0) + 1;
    });
    return Object.keys(monthCounts).length;
  };

  const getActiveRoutes = () => {
    const routes = new Set();
    metrics.tripsData.forEach(trip => {
      routes.add(`${trip.origin}-${trip.destiny}`);
    });
    return routes.size;
  };

  const cards = [
    {
      title: 'Profissionais',
      value: metrics.totalEmployees,
      icon: 'bi-people-fill',
      color: 'primary',
      link: '/employees'
    },
    {
      title: 'Caminhões',
      value: metrics.totalTrucks,
      icon: 'bi-truck',
      color: 'success',
      link: '/trucks'
    },
    {
      title: 'Viagens',
      value: metrics.totalTrips,
      icon: 'bi-geo-alt-fill',
      color: 'info',
      link: '/trips'
    },
    {
      title: 'Mercadorias',
      value: metrics.totalMerchandises,
      icon: 'bi-box-seam',
      color: 'warning',
      link: '/merchandises'
    }
  ];

  const statsCards = [
    {
      title: 'Total KM Rodados',
      value: new Intl.NumberFormat('pt-BR').format(calculateTotalKm()),
      subtitle: 'Quilômetros',
      icon: 'bi-speedometer2',
      color: 'primary'
    },
    {
      title: 'Combustível Consumido',
      value: new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2 }).format(calculateTotalFuel()),
      subtitle: 'Litros',
      icon: 'bi-fuel-pump',
      color: 'danger'
    },
    {
      title: 'Total em Pagamentos',
      value: new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(calculateTotalPaymentsValue()),
      subtitle: 'Remunerações',
      icon: 'bi-cash-coin',
      color: 'success'
    },
    {
      title: 'Rotas Ativas',
      value: getActiveRoutes(),
      subtitle: 'Origens/Destinos',
      icon: 'bi-signpost-2',
      color: 'info'
    }
  ];

  if (loading) {
    return (
      <Layout>
        <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Carregando...</span>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div style={{ padding: '20px' }}>
        {/* Header */}
        <div className="mb-4">
          <h2 className="fw-bold mb-2">
            <i className="bi bi-speedometer2 text-primary me-2"></i>
            Dashboard
          </h2>
          <p className="text-muted">Visão geral do sistema de gestão de frota</p>
        </div>

        {/* Filtros de Data */}
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-3">
                <label className="form-label small text-muted">Data Inicial</label>
                <input
                  type="date"
                  className="form-control"
                  value={filters.dateCreatedStart}
                  onChange={(e) => setFilters({...filters, dateCreatedStart: e.target.value})}
                />
              </div>
              <div className="col-md-3">
                <label className="form-label small text-muted">Data Final</label>
                <input
                  type="date"
                  className="form-control"
                  value={filters.dateCreatedEnd}
                  onChange={(e) => setFilters({...filters, dateCreatedEnd: e.target.value})}
                />
              </div>
              <div className="col-md-6 d-flex align-items-end gap-2">
                <button className="btn btn-primary" onClick={handleSearch}>
                  <i className="bi bi-search me-2"></i>
                  Filtrar
                </button>
                <button className="btn btn-outline-secondary" onClick={handleClearFilters}>
                  <i className="bi bi-x-circle me-2"></i>
                  Limpar
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Cards de Contagem */}
        <div className="row mb-4">
          {cards.map((card, index) => (
            <div key={index} className="col-xl-3 col-md-6 mb-3">
              <div 
                className="card border-0 shadow-sm h-100 cursor-pointer"
                onClick={() => navigate(card.link)}
                style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="text-muted mb-2">{card.title}</h6>
                      <h2 className="fw-bold mb-0">{card.value}</h2>
                    </div>
                    <div className={`bg-${card.color} bg-opacity-10 p-3 rounded`}>
                      <i className={`bi ${card.icon} text-${card.color}`} style={{ fontSize: '2rem' }}></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Cards de Estatísticas */}
        <div className="row mb-4">
          {statsCards.map((card, index) => (
            <div key={index} className="col-xl-3 col-md-6 mb-3">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="d-flex align-items-center mb-3">
                    <div className={`bg-${card.color} bg-opacity-10 p-2 rounded me-3`}>
                      <i className={`bi ${card.icon} text-${card.color}`} style={{ fontSize: '1.5rem' }}></i>
                    </div>
                    <h6 className="text-muted mb-0">{card.title}</h6>
                  </div>
                  <h3 className="fw-bold mb-1">{card.value}</h3>
                  <small className="text-muted">{card.subtitle}</small>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Viagens e Pagamentos Recentes */}
        <div className="row">
          {/* Viagens Recentes */}
          <div className="col-lg-6 mb-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-header bg-white border-0 pt-3 pb-0">
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="fw-bold mb-3">
                    <i className="bi bi-geo-alt text-info me-2"></i>
                    Viagens Recentes
                  </h5>
                  <button 
                    className="btn btn-sm btn-outline-info"
                    onClick={() => navigate('/trips')}
                  >
                    Ver Todas
                  </button>
                </div>
              </div>
              <div className="card-body">
                {metrics.recentTrips.length > 0 ? (
                  <div className="list-group list-group-flush">
                    {metrics.recentTrips.map((trip, index) => (
                      <div key={index} className="list-group-item px-0 border-0 border-bottom">
                        <div className="d-flex justify-content-between align-items-start">
                          <div className="flex-grow-1">
                            <div className="fw-bold text-dark mb-1">
                              {trip.origin} → {trip.destiny}
                            </div>
                            <small className="text-muted">
                              <i className="bi bi-truck me-1"></i>
                              {trip.truck?.plate || 'N/A'} - {trip.truck?.model || 'N/A'}
                            </small>
                            <div className="mt-2">
                              <span className="badge bg-light text-dark me-2">
                                <i className="bi bi-speedometer2 me-1"></i>
                                {new Intl.NumberFormat('pt-BR').format((trip.endKm || 0) - (trip.initialKm || 0))} km
                              </span>
                              <span className="badge bg-light text-dark">
                                <i className="bi bi-fuel-pump me-1"></i>
                                {new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2 }).format(trip.fuelUsedLiters || 0)} L
                              </span>
                            </div>
                          </div>
                          <div className="text-end">
                            <small className="text-muted">
                              {new Date(trip.dateGo).toLocaleDateString('pt-BR')}
                            </small>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <i className="bi bi-inbox text-muted" style={{ fontSize: '3rem' }}></i>
                    <p className="text-muted mt-2">Nenhuma viagem registrada</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Pagamentos Recentes */}
          <div className="col-lg-6 mb-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-header bg-white border-0 pt-3 pb-0">
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="fw-bold mb-3">
                    <i className="bi bi-cash-coin text-success me-2"></i>
                    Pagamentos Recentes
                  </h5>
                  <button 
                    className="btn btn-sm btn-outline-success"
                    onClick={() => navigate('/payments')}
                  >
                    Ver Todos
                  </button>
                </div>
              </div>
              <div className="card-body">
                {metrics.recentPayments.length > 0 ? (
                  <div className="list-group list-group-flush">
                    {metrics.recentPayments.map((payment, index) => (
                      <div key={index} className="list-group-item px-0 border-0 border-bottom">
                        <div className="d-flex justify-content-between align-items-start">
                          <div className="flex-grow-1">
                            <div className="fw-bold text-dark mb-1">
                              {payment.employee?.name || 'N/A'}
                            </div>
                            <small className="text-muted">
                              <i className="bi bi-person-badge me-1"></i>
                              {payment.employee?.cpf?.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4') || 'N/A'}
                            </small>
                            <div className="mt-2">
                              <span className={`badge ${payment.paymentType === 'Salary' ? 'bg-primary' : 'bg-warning'}`}>
                                {payment.paymentType === 'Salary' ? 'Salário' : 'Bônus'}
                              </span>
                            </div>
                          </div>
                          <div className="text-end">
                            <div className="fw-bold text-success mb-1">
                              {new Intl.NumberFormat('pt-BR', {
                                style: 'currency',
                                currency: 'BRL'
                              }).format(payment.amount)}
                            </div>
                            <small className="text-muted">
                              {new Date(payment.paymentDate).toLocaleDateString('pt-BR')}
                            </small>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <i className="bi bi-inbox text-muted" style={{ fontSize: '3rem' }}></i>
                    <p className="text-muted mt-2">Nenhum pagamento registrado</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
