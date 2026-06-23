import { useState, useEffect } from 'react';
import { fetchFarmers, createFarmer, updateFarmer, deleteFarmer } from '../services/api';
import Modal from '../components/Modal';
import { Plus, Edit2, Trash2 } from 'lucide-react';

const FarmersPage = ({ token, userRole }) => {
  const [farmers, setFarmers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    state: '',
    district: '',
    village: '',
    areaInAcres: '',
    soilType: ''
  });

  const loadFarmers = async () => {
    try {
      const data = await fetchFarmers();
      setFarmers(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadFarmers();
  }, []);

  const handleOpenModal = (farmer = null) => {
    if (farmer) {
      setEditingId(farmer._id);
      setFormData({
        name: farmer.name,
        phone: farmer.phone,
        state: farmer.location.state,
        district: farmer.location.district,
        village: farmer.location.village || '',
        areaInAcres: farmer.landDetails.areaInAcres,
        soilType: farmer.landDetails.soilType || ''
      });
    } else {
      setEditingId(null);
      setFormData({ name: '', phone: '', state: '', district: '', village: '', areaInAcres: '', soilType: '' });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name: formData.name,
      phone: formData.phone,
      location: { state: formData.state, district: formData.district, village: formData.village },
      landDetails: { areaInAcres: Number(formData.areaInAcres), soilType: formData.soilType }
    };

    try {
      if (editingId) {
        await updateFarmer(editingId, payload);
      } else {
        await createFarmer(payload);
      }
      setIsModalOpen(false);
      loadFarmers();
    } catch (err) {
      alert("Error saving farmer: " + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this farmer?")) {
      try {
        await deleteFarmer(id);
        loadFarmers();
      } catch (err) {
        alert("Error deleting farmer: " + err.message);
      }
    }
  };

  return (
    <div className="container" style={{ marginTop: '2rem' }}>
      <div className="flex justify-between items-center mb-4">
        <h1>Farmers Directory</h1>
        {token && (
          <button className="btn btn-accent" onClick={() => handleOpenModal()}>
            <Plus size={20} /> Add Farmer
          </button>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {farmers.map(farmer => (
          <div key={farmer._id} className="card">
            <h3>{farmer.name}</h3>
            <p style={{ margin: '0.5rem 0' }}>📞 {farmer.phone}</p>
            <p style={{ margin: '0.5rem 0', fontSize: '0.9rem' }}>
              📍 {farmer.location.district}, {farmer.location.state}
            </p>
            <p style={{ margin: '0.5rem 0', fontSize: '0.9rem' }}>
              🌱 {farmer.landDetails.areaInAcres} Acres - {farmer.landDetails.soilType}
            </p>
            {token && userRole === 'admin' && (
              <div className="flex justify-between mt-4">
                <button className="btn btn-outline" onClick={() => handleOpenModal(farmer)}>
                  <Edit2 size={16} /> Edit
                </button>
                <button className="btn btn-danger" onClick={() => handleDelete(farmer._id)}>
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingId ? 'Edit Farmer' : 'Add Farmer'}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input className="form-control" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
          </div>
          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input className="form-control" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
          </div>
          <div className="flex gap-4">
            <div className="form-group w-full">
              <label className="form-label">State</label>
              <input className="form-control" required value={formData.state} onChange={e => setFormData({...formData, state: e.target.value})} />
            </div>
            <div className="form-group w-full">
              <label className="form-label">District</label>
              <input className="form-control" required value={formData.district} onChange={e => setFormData({...formData, district: e.target.value})} />
            </div>
          </div>
          <div className="flex gap-4">
            <div className="form-group w-full">
              <label className="form-label">Land Area (Acres)</label>
              <input type="number" step="0.1" className="form-control" required value={formData.areaInAcres} onChange={e => setFormData({...formData, areaInAcres: e.target.value})} />
            </div>
            <div className="form-group w-full">
              <label className="form-label">Soil Type</label>
              <input className="form-control" value={formData.soilType} onChange={e => setFormData({...formData, soilType: e.target.value})} />
            </div>
          </div>
          <button type="submit" className="btn btn-primary w-full mt-4">Save Farmer</button>
        </form>
      </Modal>
    </div>
  );
};

export default FarmersPage;
