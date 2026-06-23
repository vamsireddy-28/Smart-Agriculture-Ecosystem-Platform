import { useState, useEffect } from 'react';
import { fetchCrops, fetchFarmers, createCrop, updateCrop, deleteCrop } from '../services/api';
import Modal from '../components/Modal';
import { Plus, Edit2, Trash2 } from 'lucide-react';

const CropsPage = ({ token, userRole }) => {
  const [crops, setCrops] = useState([]);
  const [farmers, setFarmers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    farmerId: '',
    cropName: '',
    season: 'Kharif',
    areaPlanted: '',
    expectedYield: '',
    status: 'Growing'
  });

  const loadData = async () => {
    try {
      const [cropsData, farmersData] = await Promise.all([fetchCrops(), fetchFarmers()]);
      setCrops(cropsData);
      setFarmers(farmersData);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenModal = (crop = null) => {
    if (crop) {
      setEditingId(crop._id);
      setFormData({
        farmerId: crop.farmerId?._id || crop.farmerId,
        cropName: crop.cropName,
        season: crop.season,
        areaPlanted: crop.areaPlanted,
        expectedYield: crop.expectedYield || '',
        status: crop.status
      });
    } else {
      setEditingId(null);
      setFormData({ farmerId: farmers[0]?._id || '', cropName: '', season: 'Kharif', areaPlanted: '', expectedYield: '', status: 'Growing' });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      areaPlanted: Number(formData.areaPlanted),
      expectedYield: Number(formData.expectedYield)
    };

    try {
      if (editingId) {
        await updateCrop(editingId, payload);
      } else {
        await createCrop(payload);
      }
      setIsModalOpen(false);
      loadData();
    } catch (err) {
      alert("Error saving crop: " + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this crop?")) {
      try {
        await deleteCrop(id);
        loadData();
      } catch (err) {
        alert("Error deleting crop: " + err.message);
      }
    }
  };

  return (
    <div className="container" style={{ marginTop: '2rem' }}>
      <div className="flex justify-between items-center mb-4">
        <h1>Crops Directory</h1>
        {token && userRole === 'admin' && (
          <button className="btn btn-accent" onClick={() => handleOpenModal()}>
            <Plus size={20} /> Add Crop
          </button>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {crops.map(crop => (
          <div key={crop._id} className="card">
            <div className="flex justify-between items-center">
              <h3>{crop.cropName}</h3>
              <span style={{ 
                fontSize: '0.8rem', padding: '0.2rem 0.5rem', borderRadius: '4px',
                backgroundColor: crop.status === 'Growing' ? 'var(--accent-color)' : 'var(--border-color)',
                color: crop.status === 'Growing' ? '#ffffff' : 'var(--text-secondary)'
              }}>
                {crop.status}
              </span>
            </div>
            <p style={{ margin: '0.5rem 0', fontSize: '0.9rem' }}>Farmer: {crop.farmerId?.name || 'Unknown'}</p>
            <p style={{ margin: '0.5rem 0', fontSize: '0.9rem' }}>Season: {crop.season}</p>
            <p style={{ margin: '0.5rem 0', fontSize: '0.9rem' }}>Area: {crop.areaPlanted} Acres</p>
            <p style={{ margin: '0.5rem 0', fontSize: '0.9rem' }}>Expected Yield: {crop.expectedYield} qtl</p>
            
            {token && userRole === 'admin' && (
              <div className="flex justify-between mt-4">
                <button className="btn btn-outline" onClick={() => handleOpenModal(crop)}>
                  <Edit2 size={16} /> Edit
                </button>
                <button className="btn btn-danger" onClick={() => handleDelete(crop._id)}>
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingId ? 'Edit Crop' : 'Add Crop'}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Farmer</label>
            <select className="form-control" required value={formData.farmerId} onChange={e => setFormData({...formData, farmerId: e.target.value})}>
              <option value="" disabled>Select Farmer</option>
              {farmers.map(f => <option key={f._id} value={f._id}>{f.name}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Crop Name</label>
            <input className="form-control" required value={formData.cropName} onChange={e => setFormData({...formData, cropName: e.target.value})} />
          </div>
          <div className="flex gap-4">
            <div className="form-group w-full">
              <label className="form-label">Season</label>
              <select className="form-control" value={formData.season} onChange={e => setFormData({...formData, season: e.target.value})}>
                <option value="Kharif">Kharif</option>
                <option value="Rabi">Rabi</option>
                <option value="Zaid">Zaid</option>
                <option value="Year-round">Year-round</option>
              </select>
            </div>
            <div className="form-group w-full">
              <label className="form-label">Status</label>
              <select className="form-control" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                <option value="Growing">Growing</option>
                <option value="Harvested">Harvested</option>
                <option value="Sold">Sold</option>
              </select>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="form-group w-full">
              <label className="form-label">Area Planted (Acres)</label>
              <input type="number" step="0.1" className="form-control" required value={formData.areaPlanted} onChange={e => setFormData({...formData, areaPlanted: e.target.value})} />
            </div>
            <div className="form-group w-full">
              <label className="form-label">Expected Yield</label>
              <input type="number" className="form-control" value={formData.expectedYield} onChange={e => setFormData({...formData, expectedYield: e.target.value})} />
            </div>
          </div>
          <button type="submit" className="btn btn-primary w-full mt-4">Save Crop</button>
        </form>
      </Modal>
    </div>
  );
};

export default CropsPage;
