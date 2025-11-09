import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DataTable from 'react-data-table-component';
import { IMaskInput } from 'react-imask';
import Layout from '../components/Layout';
import merchandiseService from '../services/merchandiseService';
import truckService from '../services/truckService';

const Merchandises = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [perPage, setPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchText, setSearchText] = useState('');
  const [filters, setFilters] = useState({
    name: '',
    type: '',
    dateCreatedStart: '',
    dateCreatedEnd: ''
  });
  const [showModal, setShowModal] = useState(false);
  const [editingMerchandise, setEditingMerchandise] = useState(null);
  const [trucks, setTrucks] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    weight: '',
    price: '',
    truckId: ''
  });
  const navigate = useNavigate();

  const columns = [
    {
      name: 'Nome',
      selector: row => row.name,
      sortable: true,
      grow: 2
    },
    {
      name: 'Tipo',
      selector: row => row.type,
      sortable: true,
      width: '150px'
    },
    {
      name: 'Peso (kg)',
      selector: row => row.weight,
      sortable: true,
      format: row => new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2 }).format(row.weight),
      right: true,
      width: '120px'
    },
    {
      name: 'Preço',
      selector: row => row.price,
      sortable: true,
      format: row => new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
      }).format(row.price),
      right: true,
      width: '150px'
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

  const fetchMerchandises = async (page, size = perPage, filterParams = filters) => {
    setLoading(true);
    try {
      const response = await merchandiseService.list({
        draw: 1,
        start: (page - 1) * size,
        length: size,
        sortBy: 'name',
        sortDirection: 'asc',
        name: filterParams.name,
        type: filterParams.type,
        dateCreatedStart: filterParams.dateCreatedStart,
        dateCreatedEnd: filterParams.dateCreatedEnd
      });

      setData(response.data || []);
      setTotalRows(response.recordsTotal || 0);
    } catch (error) {
      console.error('Erro ao buscar mercadorias:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchTrucks = async () => {
    try {
      const response = await truckService.list({
        draw: 1,
        start: 0,
        length: 1000,
        sortBy: 'plate',
        sortDirection: 'asc'
      });
      setTrucks(response.data || []);
    } catch (error) {
      console.error('Erro ao buscar caminhões:', error);
    }
  };

  useEffect(() => {
    fetchMerchandises(currentPage);
    fetchTrucks();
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
    fetchMerchandises(1, perPage, filters);
  };

  const handleClearFilters = () => {
    setFilters({ name: '', type: '', dateCreatedStart: '', dateCreatedEnd: '' });
    setCurrentPage(1);
    fetchMerchandises(1, perPage, { name: '', type: '', dateCreatedStart: '', dateCreatedEnd: '' });
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleEdit = (merchandise) => {
    setEditingMerchandise(merchandise);
    setFormData({
      name: merchandise.name,
      type: merchandise.type,
      weight: String(merchandise.weight || ''),
      price: String(merchandise.price || ''),
      truckId: String(merchandise.truck?.id || '')
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir esta mercadoria?')) {
      try {
        await merchandiseService.delete(id);
        fetchMerchandises(currentPage);
      } catch (error) {
        alert('Erro ao excluir mercadoria');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const submitData = {
        ...formData,
        truckId: formData.truckId ? parseInt(formData.truckId) : null
      };
      
      if (editingMerchandise) {
        await merchandiseService.update(editingMerchandise.id, submitData);
      } else {
        await merchandiseService.create(submitData);
      }
      setShowModal(false);
      setEditingMerchandise(null);
      setFormData({
        name: '',
        type: '',
        weight: '',
        price: '',
        truckId: ''
      });
      fetchMerchandises(currentPage);
    } catch (error) {
      alert('Erro ao salvar mercadoria');
    }
  };

  const handleNewMerchandise = () => {
    setEditingMerchandise(null);
    setFormData({
      name: '',
      type: '',
      weight: '',
      price: '',
      truckId: ''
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
                <i className="bi bi-box-seam text-primary me-2"></i>
                Mercadorias
              </h4>
              <button className="btn btn-primary" onClick={handleNewMerchandise}>
                <i className="bi bi-plus-circle me-2"></i>
                Nova Mercadoria
              </button>
            </div>
            
            <div className="row g-3">
              <div className="col-md-2">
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
                <label className="form-label small text-muted">Tipo</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Filtrar por tipo..."
                  value={filters.type}
                  onChange={(e) => setFilters({...filters, type: e.target.value})}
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
                  {editingMerchandise ? 'Editar Mercadoria' : 'Nova Mercadoria'}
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
                    <label className="form-label">Tipo</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.type}
                      onChange={(e) => setFormData({...formData, type: e.target.value})}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Peso (kg)</label>
                    <IMaskInput
                      mask={Number}
                      scale={2}
                      thousandsSeparator="."
                      radix=","
                      mapToRadix={['.']}
                      min={0}
                      max={999999.99}
                      className="form-control"
                      value={String(formData.weight || '')}
                      unmask={true}
                      onAccept={(value) => setFormData({...formData, weight: value})}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Preço</label>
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
                      value={String(formData.price || '')}
                      unmask={true}
                      onAccept={(value) => setFormData({...formData, price: value})}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Caminhão</label>
                    <select
                      className="form-select"
                      value={formData.truckId}
                      onChange={(e) => setFormData({...formData, truckId: e.target.value})}
                    >
                      <option value="">Selecione um caminhão</option>
                      {trucks.map(truck => (
                        <option key={truck.id} value={truck.id}>
                          {truck.plate} - {truck.model}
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

export default Merchandises;
