import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DataTable from 'react-data-table-component';
import { IMaskInput } from 'react-imask';
import Layout from '../components/Layout';
import paymentService from '../services/paymentService';
import employeeService from '../services/employeeService';

const Payments = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [perPage, setPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({ employeeName: '', paymentType: '', dateCreatedStart: '', dateCreatedEnd: '' });
  const [showModal, setShowModal] = useState(false);
  const [editingPayment, setEditingPayment] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState({
    paymentType: 'Salary',
    employeeId: ''
  });
  const navigate = useNavigate();

  const paymentTypes = [
    { value: 'Salary', label: 'Salário' },
    { value: 'Bonus', label: 'Bônus' }
  ];

  const columns = [
    {
      name: 'Valor',
      selector: row => row.amount,
      sortable: true,
      format: row => new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
      }).format(row.amount),
      width: '150px'
    },
    {
      name: 'Data do Pagamento',
      selector: row => row.paymentDate,
      sortable: true,
      format: row => new Date(row.paymentDate).toLocaleString('pt-BR'),
      width: '200px'
    },
    {
      name: 'Tipo',
      selector: row => row.paymentType,
      sortable: true,
      format: row => paymentTypes.find(pt => pt.value === row.paymentType)?.label || row.paymentType,
      width: '150px'
    },
    {
      name: 'Funcionário',
      selector: row => row.employee?.name || '-',
      sortable: true,
      grow: 2
    },
    {
      name: 'Ações',
      cell: row => (
        <div className="d-flex gap-2">
          <button 
            className="btn btn-sm btn-outline-primary"
            onClick={() => handleEdit(row)}
          >
            <i className="bi bi-pencil"></i>
          </button>
          <button 
            className="btn btn-sm btn-outline-danger"
            onClick={() => handleDelete(row.id)}
          >
            <i className="bi bi-trash"></i>
          </button>
        </div>
      ),
      width: '120px',
      center: true
    }
  ];

  const fetchPayments = async (page, size = perPage, filterParams = filters) => {
    setLoading(true);
    try {
      const response = await paymentService.list({
        draw: 1,
        start: (page - 1) * size,
        length: size,
        sortBy: 'paymentDate',
        sortDirection: 'desc',
        employeeName: filterParams.employeeName,
        paymentType: filterParams.paymentType,
        dateCreatedStart: filterParams.dateCreatedStart,
        dateCreatedEnd: filterParams.dateCreatedEnd
      });

      setData(response.data || []);
      setTotalRows(response.recordsTotal || 0);
    } catch (error) {
      console.error('Erro ao buscar pagamentos:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchEmployees = async () => {
    try {
      const response = await employeeService.list({
        draw: 1,
        start: 0,
        length: 1000,
        sortBy: 'name',
        sortDirection: 'asc',
        name: '',
        cpf: ''
      });
      setEmployees(response.data || []);
    } catch (error) {
      console.error('Erro ao buscar funcionários:', error);
    }
  };

  useEffect(() => {
    fetchPayments(currentPage);
    fetchEmployees();
  }, [currentPage, perPage]);

  const handlePageChange = page => {
    setCurrentPage(page);
  };

  const handlePerRowsChange = async (newPerPage, page) => {
    setPerPage(newPerPage);
    setCurrentPage(page);
  };

  const handleSearch = () => {
    setCurrentPage(1);
    fetchPayments(1, perPage, filters);
  };

  const handleClearFilters = () => {
    const clearedFilters = { employeeName: '', paymentType: '', dateCreatedStart: '', dateCreatedEnd: '' };
    setFilters(clearedFilters);
    setCurrentPage(1);
    fetchPayments(1, perPage, clearedFilters);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleEdit = (payment) => {
    setEditingPayment(payment);
    setFormData({
      paymentType: payment.paymentType,
      employeeId: String(payment.employee?.id || '')
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir este pagamento?')) {
      try {
        await paymentService.delete(id);
        fetchPayments(currentPage);
      } catch (error) {
        alert('Erro ao excluir pagamento');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const submitData = {
        ...formData,
        employeeId: formData.employeeId ? parseInt(formData.employeeId) : null
      };
      
      if (editingPayment) {
        await paymentService.update(editingPayment.id, submitData);
      } else {
        await paymentService.create(submitData);
      }
      setShowModal(false);
      setEditingPayment(null);
      setFormData({
        paymentType: 'Salary',
        employeeId: ''
      });
      fetchPayments(currentPage);
    } catch (error) {
      alert('Erro ao salvar pagamento');
    }
  };

  const handleNewPayment = () => {
    setEditingPayment(null);
    setFormData({
      paymentType: 'Salary',
      employeeId: ''
    });
    setShowModal(true);
  };

  const paginationComponentOptions = {
    rowsPerPageText: 'Linhas por página:',
    rangeSeparatorText: 'de',
    selectAllRowsItem: true,
    selectAllRowsItemText: 'Todos',
  };

  const customStyles = {
    table: {
      style: {
        width: '100%',
      },
    },
    header: {
      style: {
        minHeight: '56px',
      },
    },
    headRow: {
      style: {
        backgroundColor: '#f8f9fa',
        borderBottomWidth: '2px',
        borderBottomColor: '#dee2e6',
        fontWeight: 'bold',
      },
    },
    rows: {
      style: {
        fontSize: '14px',
        '&:hover': {
          backgroundColor: '#f8f9fa',
        },
      },
    },
  };

  return (
    <Layout>
      <div style={{ width: '100%', height: '100%', padding: '20px' }}>
        <div className="card shadow-sm border-0" style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
          <div className="card-header bg-white border-0 pt-4 px-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 className="mb-0 fw-bold">
                <i className="bi bi-cash-coin text-primary me-2"></i>
                Pagamentos
              </h4>
              <button className="btn btn-primary" onClick={handleNewPayment}>
                <i className="bi bi-plus-circle me-2"></i>
                Novo Pagamento
              </button>
            </div>
            
            <div className="row g-3">
              <div className="col-md-3">
                <label className="form-label small text-muted">Funcionário</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Filtrar por funcionário..."
                  value={filters.employeeName}
                  onChange={(e) => setFilters({...filters, employeeName: e.target.value})}
                  onKeyPress={handleKeyPress}
                />
              </div>
              {/* <div className="col-md-2">
                <label className="form-label small text-muted">Tipo</label>
                <select
                  className="form-select"
                  value={filters.paymentType}
                  onChange={(e) => setFilters({...filters, paymentType: e.target.value})}
                >
                  <option value="">Todos</option>
                  <option value="Salary">Salário</option>
                  <option value="Bonus">Bônus</option>
                </select>
              </div>
              */}
              <div className="col-md-2">
                <label className="form-label small text-muted">Data Inicial</label>
                <input
                  type="date"
                  className="form-control"
                  value={filters.dateCreatedStart}
                  onChange={(e) => setFilters({...filters, dateCreatedStart: e.target.value})}
                />
              </div>
              <div className="col-md-2">
                <label className="form-label small text-muted">Data Final</label>
                <input
                  type="date"
                  className="form-control"
                  value={filters.dateCreatedEnd}
                  onChange={(e) => setFilters({...filters, dateCreatedEnd: e.target.value})}
                />
              </div>
              <div className="col-md-3 d-flex align-items-end gap-2">
                <button className="btn btn-primary" onClick={handleSearch}>
                  <i className="bi bi-search me-2"></i>
                  Buscar
                </button>
                <button className="btn btn-outline-secondary" onClick={handleClearFilters}>
                  <i className="bi bi-x-circle me-2"></i>
                  Limpar
                </button>
              </div>
            </div>
          </div>

          <div className="card-body p-0" style={{ flex: 1, overflow: 'auto' }}>
            <DataTable
              columns={columns}
              data={data}
              progressPending={loading}
              pagination
              paginationServer
              paginationTotalRows={totalRows}
              onChangeRowsPerPage={handlePerRowsChange}
              onChangePage={handlePageChange}
              paginationComponentOptions={paginationComponentOptions}
              noDataComponent={
                <div className="text-center py-5">
                  <i className="bi bi-inbox text-muted" style={{ fontSize: '3rem' }}></i>
                  <p className="text-muted mt-3">Nenhum registro encontrado</p>
                </div>
              }
              progressComponent={
                <div className="text-center py-5">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Carregando...</span>
                  </div>
                </div>
              }
              highlightOnHover
              striped
              responsive
              customStyles={customStyles}
            />
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {editingPayment ? 'Editar Pagamento' : 'Novo Pagamento'}
                </h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Funcionário</label>
                    <select
                      className="form-select"
                      value={formData.employeeId}
                      onChange={(e) => setFormData({...formData, employeeId: e.target.value})}
                      required
                    >
                      <option value="">Selecione um funcionário</option>
                      {employees.map(employee => (
                        <option key={employee.id} value={employee.id}>
                          {employee.name} - {employee.cpf} - {new Intl.NumberFormat('pt-BR', {
                            style: 'currency',
                            currency: 'BRL'
                          }).format(employee.remuneration)}
                        </option>
                      ))}
                    </select>
                    <small className="text-muted">O valor do pagamento será a remuneração do funcionário</small>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Tipo de Pagamento</label>
                    <select
                      className="form-select"
                      value={formData.paymentType}
                      onChange={(e) => setFormData({...formData, paymentType: e.target.value})}
                      required
                    >
                      {paymentTypes.map(type => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                    Cancelar
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Salvar
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Payments;
