import React, { useState, useEffect } from 'react';
import Navbar from '../common/Navbar';
import Sidebar from '../common/Sidebar';
import Footer from '../common/Footer';
import Loader from '../common/Loader';
import { memberService } from '../../services/memberService';
import { toast } from 'react-toastify';
import { Plus, Edit, Trash2, Search, X } from 'lucide-react';
import { GOALS, EXPERIENCE_LEVELS, BATCHES } from '../../utils/constants';

const MemberManagement = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    email: '',
    first_name: '',
    last_name: '',
    age: '',
    goal: 'general fitness',
    batch: BATCHES[0],
    membership_months: 6,
    height: '',
    weight: '',
    phone: '',
    experience: 'beginner'
  });

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const response = await memberService.getAllMembers();
      setMembers(response.members || []);
    } catch (error) {
      toast.error('Failed to fetch members');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (editingMember) {
        await memberService.updateMember(editingMember.id, formData);
        toast.success('Member updated successfully');
      } else {
        await memberService.createMember(formData);
        toast.success('Member created successfully');
      }
      
      fetchMembers();
      closeModal();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this member?')) {
      try {
        await memberService.deleteMember(id);
        toast.success('Member deleted successfully');
        fetchMembers();
      } catch (error) {
        toast.error('Failed to delete member');
      }
    }
  };

  const openModal = (member = null) => {
    if (member) {
      setEditingMember(member);
      setFormData({
        ...formData,
        email: member.email,
        first_name: member.full_name?.split(' ')[0] || '',
        last_name: member.full_name?.split(' ')[1] || '',
        age: member.age,
        goal: member.goal,
        batch: member.batch,
        experience: member.experience,
        phone: member.phone
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingMember(null);
    setFormData({
      username: '',
      password: '',
      email: '',
      first_name: '',
      last_name: '',
      age: '',
      goal: 'general fitness',
      batch: BATCHES[0],
      membership_months: 6,
      height: '',
      weight: '',
      phone: '',
      experience: 'beginner'
    });
  };

  const filteredMembers = members.filter(member =>
    member.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <Loader message="Loading members..." />;

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-content">
        <Sidebar role="admin" />
        <main className="main-content">
          <div className="page-header">
            <h1>Member Management</h1>
            <button className="btn-primary" onClick={() => openModal()}>
              <Plus size={20} />
              Add Member
            </button>
          </div>

          <div className="search-bar">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search members..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Goal</th>
                  <th>Experience</th>
                  <th>Batch</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredMembers.map((member) => (
                  <tr key={member.id}>
                    <td>{member.username}</td>
                    <td>{member.email}</td>
                    <td><span className="badge">{member.goal}</span></td>
                    <td>{member.experience}</td>
                    <td>{member.batch}</td>
                    <td>
                      <span className={`status-badge ${member.is_active ? 'active' : 'inactive'}`}>
                        {member.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn-icon edit"
                          onClick={() => openModal(member)}
                          title="Edit"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          className="btn-icon delete"
                          onClick={() => handleDelete(member.id)}
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Modal */}
          {showModal && (
            <div className="modal-overlay" onClick={closeModal}>
              <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                  <h2>{editingMember ? 'Edit Member' : 'Add New Member'}</h2>
                  <button className="close-btn" onClick={closeModal}>
                    <X size={24} />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="modal-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label>Username *</label>
                      <input
                        type="text"
                        value={formData.username}
                        onChange={(e) => setFormData({...formData, username: e.target.value})}
                        required
                        disabled={editingMember}
                      />
                    </div>
                    {!editingMember && (
                      <div className="form-group">
                        <label>Password *</label>
                        <input
                          type="password"
                          value={formData.password}
                          onChange={(e) => setFormData({...formData, password: e.target.value})}
                          required
                        />
                      </div>
                    )}
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>First Name</label>
                      <input
                        type="text"
                        value={formData.first_name}
                        onChange={(e) => setFormData({...formData, first_name: e.target.value})}
                      />
                    </div>
                    <div className="form-group">
                      <label>Last Name</label>
                      <input
                        type="text"
                        value={formData.last_name}
                        onChange={(e) => setFormData({...formData, last_name: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Age *</label>
                      <input
                        type="number"
                        value={formData.age}
                        onChange={(e) => setFormData({...formData, age: e.target.value})}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Phone</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Height (cm)</label>
                      <input
                        type="number"
                        value={formData.height}
                        onChange={(e) => setFormData({...formData, height: e.target.value})}
                      />
                    </div>
                    <div className="form-group">
                      <label>Weight (kg)</label>
                      <input
                        type="number"
                        value={formData.weight}
                        onChange={(e) => setFormData({...formData, weight: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Goal *</label>
                      <select
                        value={formData.goal}
                        onChange={(e) => setFormData({...formData, goal: e.target.value})}
                        required
                      >
                        {GOALS.map(goal => (
                          <option key={goal.value} value={goal.value}>{goal.label}</option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Experience *</label>
                      <select
                        value={formData.experience}
                        onChange={(e) => setFormData({...formData, experience: e.target.value})}
                        required
                      >
                        {EXPERIENCE_LEVELS.map(exp => (
                          <option key={exp.value} value={exp.value}>{exp.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Batch *</label>
                    <select
                      value={formData.batch}
                      onChange={(e) => setFormData({...formData, batch: e.target.value})}
                      required
                    >
                      {BATCHES.map(batch => (
                        <option key={batch} value={batch}>{batch}</option>
                      ))}
                    </select>
                  </div>

                  {!editingMember && (
                    <div className="form-group">
                      <label>Membership Duration (months) *</label>
                      <input
                        type="number"
                        value={formData.membership_months}
                        onChange={(e) => setFormData({...formData, membership_months: e.target.value})}
                        required
                      />
                    </div>
                  )}

                  <div className="modal-actions">
                    <button type="button" className="btn-secondary" onClick={closeModal}>
                      Cancel
                    </button>
                    <button type="submit" className="btn-primary">
                      {editingMember ? 'Update' : 'Create'} Member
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

export default MemberManagement;