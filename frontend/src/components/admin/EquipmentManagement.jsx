import React, { useState, useEffect } from 'react';
import Navbar from '../common/Navbar';
import Sidebar from '../common/Sidebar';
import Footer from '../common/Footer';
import Loader from '../common/Loader';
import { equipmentService } from '../../services/equipmentService';
import { toast } from 'react-toastify';
import { Plus, X } from 'lucide-react';
import { EQUIPMENT_TYPES } from '../../utils/constants';

const EquipmentManagement = () => {
  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    type: 'cardio',
    quantity: 1,
    description: ''
  });

  useEffect(() => {
    fetchEquipment();
  }, []);

  const fetchEquipment = async () => {
    try {
      const response = await equipmentService.getAllEquipment();
      setEquipment(response.equipment || []);
    } catch (error) {
      toast.error('Failed to fetch equipment');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      await equipmentService.addEquipment(formData);
      toast.success('Equipment added successfully');
      fetchEquipment();
      closeModal();
    } catch (error) {
      toast.error('Failed to add equipment');
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setFormData({
      name: '',
      type: 'cardio',
      quantity: 1,
      description: ''
    });
  };

  if (loading) return <Loader message="Loading equipment..." />;

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-content">
        <Sidebar role="admin" />
        <main className="main-content">
          <div className="page-header">
            <h1>Equipment Management</h1>
            <button className="btn-primary" onClick={() => setShowModal(true)}>
              <Plus size={20} />
              Add Equipment
            </button>
          </div>

          <div className="equipment-grid">
            {equipment.map((item) => (
              <div key={item.id} className="equipment-card">
                <div className="equipment-header">
                  <h3>{item.name}</h3>
                  <span className="equipment-type">{item.type}</span>
                </div>
                <div className="equipment-body">
                  <p><strong>Quantity:</strong> {item.quantity}</p>
                  {item.description && <p className="description">{item.description}</p>}
                </div>
              </div>
            ))}
          </div>

          {showModal && (
            <div className="modal-overlay" onClick={closeModal}>
              <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                  <h2>Add New Equipment</h2>
                  <button className="close-btn" onClick={closeModal}>
                    <X size={24} />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="modal-form">
                  <div className="form-group">
                    <label>Equipment Name *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                      placeholder="e.g., Treadmill"
                    />
                  </div>

                  <div className="form-group">
                    <label>Type *</label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({...formData, type: e.target.value})}
                      required
                    >
                      {EQUIPMENT_TYPES.map(type => (
                        <option key={type.value} value={type.value}>{type.label}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Quantity *</label>
                    <input
                      type="number"
                      value={formData.quantity}
                      onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                      required
                      min="1"
                    />
                  </div>

                  <div className="form-group">
                    <label>Description</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      rows="3"
                      placeholder="Optional description..."
                    />
                  </div>

                  <div className="modal-actions">
                    <button type="button" className="btn-secondary" onClick={closeModal}>
                      Cancel
                    </button>
                    <button type="submit" className="btn-primary">
                      Add Equipment
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          <Footer />
        </main>
      </div>
    </div>
  );
};

export default EquipmentManagement;