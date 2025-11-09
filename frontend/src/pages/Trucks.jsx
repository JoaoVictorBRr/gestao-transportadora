import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DataTable from 'react-data-table-component';
import { IMaskInput } from 'react-imask';
import Layout from '../components/Layout';
import truckService from '../services/truckService';

const Trucks = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [perPage, setPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchText, setSearchText] = useState('');
  const [filters, setFilters] = useState({
    plate: '',
    model: '',
    dateCreatedStart: '',
    dateCreatedEnd: ''
  });
  const [showModal, setShowModal] = useState(false);
  const [editingTruck, setEditingTruck] = useState(null);
  const [formData, setFormData] = useState({
    plate: '',
    model: '',
    loadCapacity: ''
  });
  const navigate = useNavigate();

  const columns = [
    {
      name: 'Placa',
      selector: row => row.plate,
      sortable: true,
      width: '150px'
    },
    {
      name: 'Modelo',
      selector: row => row.model,
      sortable: true,
      grow: 2
    },
    {
      name: 'Capacidade de Carga (kg)',
      selector: row => row.loadCapacity,
      sortable: true,
      format: row => new Intl.NumberFormat('pt-BR').format(row.loadCapacity),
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

  const fetchTrucks = async (page, size = perPage, filterParams = filters) => {
    setLoading(true);
    try {
      const response = await truckService.list({
        draw: 1,
        start: (page - 1) * size,
        length: size,
        sortBy: 'plate',
        sortDirection: 'asc',
        plate: filterParams.plate,
        model: filterParams.model,
        dateCreatedStart: filterParams.dateCreatedStart,
        dateCreatedEnd: filterParams.dateCreatedEnd
      });

      setData(response.data || []);
      setTotalRows(response.recordsTotal || 0);
    } catch (error) {
      console.error('Erro ao buscar caminhões:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrucks(currentPage);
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
    fetchTrucks(1, perPage, filters);
  };

  const handleClearFilters = () => {
    setFilters({ plate: '', model: '', dateCreatedStart: '', dateCreatedEnd: '' });
    setCurrentPage(1);
    fetchTrucks(1, perPage, { plate: '', model: '', dateCreatedStart: '', dateCreatedEnd: '' });
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleEdit = (truck) => {
    setEditingTruck(truck);
    setFormData({
      plate: truck.plate,
      model: truck.model,
      loadCapacity: truck.loadCapacity
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir este caminhão?')) {
      try {
        await truckService.delete(id);
        fetchTrucks(currentPage);
      } catch (error) {
        alert('Erro ao excluir caminhão');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingTruck) {
        await truckService.update(editingTruck.id, formData);
      } else {
        await truckService.create(formData);
      }
      setShowModal(false);
      setEditingTruck(null);
      setFormData({ plate: '', model: '', loadCapacity: '' });
      fetchTrucks(currentPage);
    } catch (error) {
      alert('Erro ao salvar caminhão');
    }
  };

  const handleNewTruck = () => {
    setEditingTruck(null);
    setFormData({ plate: '', model: '', loadCapacity: '' });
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
                <i className="bi bi-truck text-primary me-2"></i>
                Caminhões
              </h4>
              <button className="btn btn-primary" onClick={handleNewTruck}>
                <i className="bi bi-plus-circle me-2"></i>
                Novo Caminhão
              </button>
            </div>
            
            <div className="row g-3">
              <div className="col-md-2">
                <label className="form-label small text-muted">Placa</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Filtrar por placa..."
                  value={filters.plate}
                  onChange={(e) => setFilters({...filters, plate: e.target.value})}
                  onKeyPress={handleKeyPress}
                />
              </div>
              <div className="col-md-2">
                <label className="form-label small text-muted">Modelo</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Filtrar por modelo..."
                  value={filters.model}
                  onChange={(e) => setFilters({...filters, model: e.target.value})}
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
              <div className="col-md-4 d-flex align-items-end gap-2">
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
                  {editingTruck ? 'Editar Caminhão' : 'Novo Caminhão'}
                </h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Placa</label>
                    <IMaskInput
                      mask="aaa-0a00"
                      definitions={{
                        'a': /[A-Za-z]/,
                        '0': /[0-9]/
                      }}
                      prepare={(value) => value.toUpperCase()}
                      className="form-control"
                      value={String(formData.plate || '')}
                      onAccept={(value) => setFormData({...formData, plate: value.toUpperCase()})}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Modelo</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.model}
                      onChange={(e) => setFormData({...formData, model: e.target.value})}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Capacidade de Carga (kg)</label>
                    <IMaskInput
                      mask={Number}
                      scale={2}
                      thousandsSeparator="."
                      radix=","
                      mapToRadix={['.']}
                      min={0}
                      max={999999.99}
                      className="form-control"
                      value={String(formData.loadCapacity || '')}
                      unmask={true}
                      onAccept={(value) => setFormData({...formData, loadCapacity: value})}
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
      )}
    </Layout>
  );
};

export default Trucks;
