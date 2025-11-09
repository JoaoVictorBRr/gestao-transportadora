import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DataTable from 'react-data-table-component';
import { IMaskInput } from 'react-imask';
import Layout from '../components/Layout';
import employeeService from '../services/employeeService';

const Employees = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [perPage, setPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchText, setSearchText] = useState('');
  const [filters, setFilters] = useState({
    name: '',
    cpf: '',
    dateCreatedStart: '',
    dateCreatedEnd: ''
  });
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    cpf: '',
    role: '',
    admissionDate: '',
    remuneration: ''
  });
  const navigate = useNavigate();

  const columns = [
    {
      name: 'Nome',
      selector: row => row.name,
      sortable: true,
      grow: 2,
      style: { fontWeight: '500' }
    },
    {
      name: 'CPF',
      selector: row => row.cpf,
      sortable: true,
      format: row => row.cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
    },
    {
      name: 'Cargo',
      selector: row => row.role,
      sortable: true,
    },
    {
      name: 'Data de Admissão',
      selector: row => row.admissionDate,
      sortable: true,
      format: row => new Date(row.admissionDate).toLocaleDateString('pt-BR')
    },
    {
      name: 'Remuneração',
      selector: row => row.remuneration,
      sortable: true,
      format: row => new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
      }).format(row.remuneration),
      right: true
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

  const fetchEmployees = async (page, size = perPage, filterParams = filters) => {
    setLoading(true);
    try {
      const response = await employeeService.list({
        draw: 1,
        start: (page - 1) * size,
        length: size,
        sortBy: 'name',
        sortDirection: 'asc',
        name: filterParams.name,
        cpf: filterParams.cpf,
        dateCreatedStart: filterParams.dateCreatedStart,
        dateCreatedEnd: filterParams.dateCreatedEnd
      });

      setData(response.data || []);
      setTotalRows(response.recordsTotal || 0);
    } catch (error) {
      console.error('Erro ao buscar profissionais:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees(currentPage);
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
    fetchEmployees(1, perPage, filters);
  };

  const handleClearFilters = () => {
    setFilters({ name: '', cpf: '', dateCreatedStart: '', dateCreatedEnd: '' });
    setCurrentPage(1);
    fetchEmployees(1, perPage, { name: '', cpf: '', dateCreatedStart: '', dateCreatedEnd: '' });
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleEdit = (employee) => {
    setEditingEmployee(employee);
    setFormData({
      name: employee.name,
      cpf: employee.cpf,
      role: employee.role,
      admissionDate: employee.admissionDate,
      remuneration: employee.remuneration
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir este profissional?')) {
      try {
        await employeeService.delete(id);
        fetchEmployees(currentPage);
      } catch (error) {
        alert('Erro ao excluir profissional');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingEmployee) {
        await employeeService.update(editingEmployee.id, formData);
      } else {
        await employeeService.create(formData);
      }
      setShowModal(false);
      setEditingEmployee(null);
      setFormData({
        name: '',
        cpf: '',
        role: '',
        admissionDate: '',
        remuneration: ''
      });
      fetchEmployees(currentPage);
    } catch (error) {
      alert('Erro ao salvar profissional');
    }
  };

  const handleNewEmployee = () => {
    setEditingEmployee(null);
    setFormData({
      name: '',
      cpf: '',
      role: '',
      admissionDate: '',
      remuneration: ''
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
          cursor: 'pointer',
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
                <i className="bi bi-people-fill text-primary me-2"></i>
                Profissionais
              </h4>
              <button className="btn btn-primary" onClick={handleNewEmployee}>
                <i className="bi bi-plus-circle me-2"></i>
                Novo Profissional
              </button>
            </div>
            
            <div className="row g-3">
              <div className="col-md-3">
                <label className="form-label small text-muted">Nome</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Filtrar por nome..."
                  value={filters.name}
                  onChange={(e) => setFilters({...filters, name: e.target.value})}
                  onKeyPress={handleKeyPress}
                />
              </div>
              <div className="col-md-2">
                <label className="form-label small text-muted">CPF</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Filtrar por CPF..."
                  value={filters.cpf}
                  onChange={(e) => setFilters({...filters, cpf: e.target.value})}
                  onKeyPress={handleKeyPress}
                />
              </div>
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
              pointerOnHover
              striped
              responsive
              customStyles={customStyles}
            />
          </div>
        </div>
      </div>

      {/* Modal para Criar/Editar */}
      <div className={`modal fade ${showModal ? 'show' : ''}`} style={{ display: showModal ? 'block' : 'none' }} tabIndex="-1">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                {editingEmployee ? 'Editar Profissional' : 'Novo Profissional'}
              </h5>
              <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Nome</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">CPF</label>
                  <IMaskInput
                    mask="000.000.000-00"
                    className="form-control"
                    value={String(formData.cpf || '')}
                    unmask={true}
                    onAccept={(value) => setFormData({...formData, cpf: value})}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Cargo</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.role}
                    onChange={(e) => setFormData({...formData, role: e.target.value})}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Data de Admissão</label>
                  <input
                    type="date"
                    className="form-control"
                    value={formData.admissionDate}
                    onChange={(e) => setFormData({...formData, admissionDate: e.target.value})}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Remuneração</label>
                  <IMaskInput
                    mask="R$ num"
                    blocks={{
                      num: {
                        mask: Number,
                        scale: 2,
                        thousandsSeparator: '.',
                        radix: ',',
                        mapToRadix: ['.'],
                        min: 0,
                        max: 999999.99
                      }
                    }}
                    className="form-control"
                    value={String(formData.remuneration || '')}
                    unmask={true}
                    onAccept={(value) => setFormData({...formData, remuneration: value})}
                    required
                  />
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
      {showModal && <div className="modal-backdrop fade show"></div>}
    </Layout>
  );
};

export default Employees;
