import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DataTable from 'react-data-table-component';
import { IMaskInput } from 'react-imask';
import Layout from '../components/Layout';
import tripService from '../services/tripService';
import truckService from '../services/truckService';

const Trips = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [perPage, setPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchText, setSearchText] = useState('');
  const [filters, setFilters] = useState({
    origin: '',
    destiny: '',
    dateCreatedStart: '',
    dateCreatedEnd: ''
  });
  const [showModal, setShowModal] = useState(false);
  const [editingTrip, setEditingTrip] = useState(null);
  const [trucks, setTrucks] = useState([]);
  const [formData, setFormData] = useState({
    origin: '',
    destiny: '',
    dateGo: '',
    dateArrival: '',
    initialKm: '',
    endKm: '',
    fuelUsedLiters: '',
    truckId: ''
  });
  const navigate = useNavigate();

  const columns = [
    {
      name: 'Origem',
      selector: row => row.origin,
      sortable: true,
      width: '150px'
    },
    {
      name: 'Destino',
      selector: row => row.destiny,
      sortable: true,
      width: '150px'
    },
    {
      name: 'Data Saída',
      selector: row => row.dateGo,
      sortable: true,
      format: row => new Date(row.dateGo).toLocaleString('pt-BR'),
      width: '180px'
    },
    {
      name: 'Data Chegada',
      selector: row => row.dateArrival,
      sortable: true,
      format: row => row.dateArrival ? new Date(row.dateArrival).toLocaleString('pt-BR') : '-',
      width: '180px'
    },
    {
      name: 'KM Inicial',
      selector: row => row.initialKm,
      sortable: true,
      format: row => new Intl.NumberFormat('pt-BR').format(row.initialKm),
      right: true,
      width: '120px'
    },
    {
      name: 'KM Final',
      selector: row => row.endKm,
      sortable: true,
      format: row => row.endKm ? new Intl.NumberFormat('pt-BR').format(row.endKm) : '-',
      right: true,
      width: '120px'
    },
    {
      name: 'Combustível (L)',
      selector: row => row.fuelUsedLiters,
      sortable: true,
      format: row => row.fuelUsedLiters ? new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2 }).format(row.fuelUsedLiters) : '-',
      right: true,
      width: '140px'
    },
    {
      name: 'Caminhão',
      selector: row => row.truck?.plate || '-',
      sortable: true,
      format: row => row.truck ? `${row.truck.plate} - ${row.truck.model}` : '-',
      width: '200px'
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

  const fetchTrips = async (page, size = perPage, filterParams = filters) => {
    setLoading(true);
    try {
      const response = await tripService.list({
        draw: 1,
        start: (page - 1) * size,
        length: size,
        sortBy: 'dateGo',
        sortDirection: 'desc',
        origin: filterParams.origin,
        destiny: filterParams.destiny,
        dateCreatedStart: filterParams.dateCreatedStart,
        dateCreatedEnd: filterParams.dateCreatedEnd
      });

      setData(response.data || []);
      setTotalRows(response.recordsTotal || 0);
    } catch (error) {
      console.error('Erro ao buscar viagens:', error);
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
    fetchTrips(currentPage);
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
    fetchTrips(1, perPage, filters);
  };

  const handleClearFilters = () => {
    setFilters({ origin: '', destiny: '', dateCreatedStart: '', dateCreatedEnd: '' });
    setCurrentPage(1);
    fetchTrips(1, perPage, { origin: '', destiny: '', dateCreatedStart: '', dateCreatedEnd: '' });
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleEdit = (trip) => {
    setEditingTrip(trip);
    setFormData({
      origin: trip.origin,
      destiny: trip.destiny,
      dateGo: trip.dateGo ? new Date(trip.dateGo).toISOString().slice(0, 16) : '',
      dateArrival: trip.dateArrival ? new Date(trip.dateArrival).toISOString().slice(0, 16) : '',
      initialKm: String(trip.initialKm || ''),
      endKm: String(trip.endKm || ''),
      fuelUsedLiters: String(trip.fuelUsedLiters || ''),
      truckId: String(trip.truck?.id || '')
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir esta viagem?')) {
      try {
        await tripService.delete(id);
        fetchTrips(currentPage);
      } catch (error) {
        alert('Erro ao excluir viagem');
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
      
      if (editingTrip) {
        await tripService.update(editingTrip.id, submitData);
      } else {
        await tripService.create(submitData);
      }
      setShowModal(false);
      setEditingTrip(null);
      setFormData({
        origin: '',
        destiny: '',
        dateGo: '',
        dateArrival: '',
        initialKm: '',
        endKm: '',
        fuelUsedLiters: '',
        truckId: ''
      });
      fetchTrips(currentPage);
    } catch (error) {
      alert('Erro ao salvar viagem');
    }
  };

  const handleNewTrip = () => {
    setEditingTrip(null);
    setFormData({
      origin: '',
      destiny: '',
      dateGo: '',
      dateArrival: '',
      initialKm: '',
      endKm: '',
      fuelUsedLiters: '',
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
                <i className="bi bi-geo-alt text-primary me-2"></i>
                Viagens
              </h4>
              <button className="btn btn-primary" onClick={handleNewTrip}>
                <i className="bi bi-plus-circle me-2"></i>
                Nova Viagem
              </button>
            </div>
            
            <div className="row g-3">
              <div className="col-md-2">
                <label className="form-label small text-muted">Origem</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Filtrar por origem..."
                  value={filters.origin}
                  onChange={(e) => setFilters({...filters, origin: e.target.value})}
                  onKeyPress={handleKeyPress}
                />
              </div>
              <div className="col-md-2">
                <label className="form-label small text-muted">Destino</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Filtrar por destino..."
                  value={filters.destiny}
                  onChange={(e) => setFilters({...filters, destiny: e.target.value})}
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
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {editingTrip ? 'Editar Viagem' : 'Nova Viagem'}
                </h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Origem</label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.origin}
                        onChange={(e) => setFormData({...formData, origin: e.target.value})}
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Destino</label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.destiny}
                        onChange={(e) => setFormData({...formData, destiny: e.target.value})}
                        required
                      />
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Data/Hora Saída</label>
                      <input
                        type="datetime-local"
                        className="form-control"
                        value={formData.dateGo}
                        onChange={(e) => setFormData({...formData, dateGo: e.target.value})}
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Data/Hora Chegada</label>
                      <input
                        type="datetime-local"
                        className="form-control"
                        value={formData.dateArrival}
                        onChange={(e) => setFormData({...formData, dateArrival: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-4 mb-3">
                      <label className="form-label">KM Inicial</label>
                      <IMaskInput
                        mask={Number}
                        scale={2}
                        thousandsSeparator="."
                        radix=","
                        mapToRadix={['.']}
                        min={0}
                        max={999999.99}
                        className="form-control"
                        value={String(formData.initialKm || '')}
                        unmask={true}
                        onAccept={(value) => setFormData({...formData, initialKm: value})}
                        required
                      />
                    </div>
                    <div className="col-md-4 mb-3">
                      <label className="form-label">KM Final</label>
                      <IMaskInput
                        mask={Number}
                        scale={2}
                        thousandsSeparator="."
                        radix=","
                        mapToRadix={['.']}
                        min={0}
                        max={999999.99}
                        className="form-control"
                        value={String(formData.endKm || '')}
                        unmask={true}
                        onAccept={(value) => setFormData({...formData, endKm: value})}
                      />
                    </div>
                    <div className="col-md-4 mb-3">
                      <label className="form-label">Combustível (L)</label>
                      <IMaskInput
                        mask={Number}
                        scale={2}
                        thousandsSeparator="."
                        radix=","
                        mapToRadix={['.']}
                        min={0}
                        max={999999.99}
                        className="form-control"
                        value={String(formData.fuelUsedLiters || '')}
                        unmask={true}
                        onAccept={(value) => setFormData({...formData, fuelUsedLiters: value})}
                      />
                    </div>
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

export default Trips;
