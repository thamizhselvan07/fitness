import React, { useState, useEffect } from 'react';
import Navbar from '../common/Navbar';
import Sidebar from '../common/Sidebar';
import Footer from '../common/Footer';
import { noticeService } from '../../services/noticeService';
import { toast } from 'react-toastify';
import { Plus, Trash2, X } from 'lucide-react';

const NoticeBoard = () => {
  const [notices, setNotices] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    message: ''
  });

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const response = await noticeService.getAllNotices();
      setNotices(response.notices || []);
    } catch (error) {
      toast.error('Failed to fetch notices');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      await noticeService.createNotice(formData);
      toast.success('Notice created successfully');
      fetchNotices();
      closeModal();
    } catch (error) {
      toast.error('Failed to create notice');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this notice?')) {
      try {
        await noticeService.deleteNotice(id);
        toast.success('Notice deleted successfully');
        fetchNotices();
      } catch (error) {
        toast.error('Failed to delete notice');
      }
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setFormData({ title: '', message: '' });
  };

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-content">
        <Sidebar role="admin" />
        <main className="main-content">
          <div className="page-header">
            <h1>Notice Board</h1>
            <button className="btn-primary" onClick={() => setShowModal(true)}>
              <Plus size={20} />
              Post Notice
            </button>
          </div>

          <div className="notices-grid">
            {notices.map((notice) => (
              <div key={notice.id} className="notice-card">
                <div className="notice-header">
                  <h3>{notice.title}</h3>
                  <button
                    className="btn-icon delete"
                    onClick={() => handleDelete(notice.id)}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                <p className="notice-message">{notice.message}</p>
                <span className="notice-date">{notice.created_at}</span>
              </div>
            ))}
          </div>

          {showModal && (
            <div className="modal-overlay" onClick={closeModal}>
              <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                  <h2>Post New Notice</h2>
                  <button className="close-btn" onClick={closeModal}>
                    <X size={24} />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="modal-form">
                  <div className="form-group">
                    <label>Title *</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                      required
                      placeholder="Notice title..."
                    />
                  </div>

                  <div className="form-group">
                    <label>Message *</label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      required
                      rows="5"
                      placeholder="Notice message..."
                    />
                  </div>

                  <div className="modal-actions">
                    <button type="button" className="btn-secondary" onClick={closeModal}>
                      Cancel
                    </button>
                    <button type="submit" className="btn-primary">
                      Post Notice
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

export default NoticeBoard;