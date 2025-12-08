import React, { useState, useEffect } from 'react';
import Navbar from '../common/Navbar';
import Sidebar from '../common/Sidebar';
import Footer from '../common/Footer';
import Loader from '../common/Loader';
import { routineService } from '../../services/routineService';
import { toast } from 'react-toastify';
import { Check, X } from 'lucide-react';

const RoutineRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [reply, setReply] = useState('');

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const response = await routineService.getAllRequests();
      setRequests(response.requests || []);
    } catch (error) {
      toast.error('Failed to fetch requests');
    } finally {
      setLoading(false);
    }
  };

  const handleResolve = (request) => {
    setSelectedRequest(request);
    setReply(`Your request to "${request.text}" has been reviewed and approved. Your workout plan has been updated accordingly.`);
    setShowModal(true);
  };

  const submitResolve = async () => {
    try {
      await routineService.resolveRequest(selectedRequest.id, reply);
      toast.success('Request resolved successfully');
      fetchRequests();
      closeModal();
    } catch (error) {
      toast.error('Failed to resolve request');
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedRequest(null);
    setReply('');
  };

  if (loading) return <Loader message="Loading requests..." />;

  const pendingRequests = requests.filter(r => !r.solved);
  const resolvedRequests = requests.filter(r => r.solved);

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-content">
        <Sidebar role="admin" />
        <main className="main-content">
          <div className="page-header">
            <h1>Routine Change Requests</h1>
            <p>{pendingRequests.length} pending requests</p>
          </div>

          <div className="requests-container">
            <div className="requests-section">
              <h2>Pending Requests</h2>
              {pendingRequests.length === 0 ? (
                <p className="empty-state">No pending requests</p>
              ) : (
                <div className="requests-list">
                  {pendingRequests.map((request) => (
                    <div key={request.id} className="request-card pending">
                      <div className="request-header">
                        <h3>{request.member_name}</h3>
                        <span className="request-date">{request.created_at}</span>
                      </div>
                      <p className="request-text">{request.text}</p>
                      <button
                        className="btn-primary btn-sm"
                        onClick={() => handleResolve(request)}
                      >
                        <Check size={16} />
                        Resolve
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="requests-section">
              <h2>Resolved Requests</h2>
              {resolvedRequests.length === 0 ? (
                <p className="empty-state">No resolved requests</p>
              ) : (
                <div className="requests-list">
                  {resolvedRequests.map((request) => (
                    <div key={request.id} className="request-card resolved">
                      <div className="request-header">
                        <h3>{request.member_name}</h3>
                        <span className="request-date">{request.created_at}</span>
                      </div>
                      <p className="request-text">{request.text}</p>
                      <div className="reply-section">
                        <strong>Reply:</strong>
                        <p>{request.reply}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {showModal && (
            <div className="modal-overlay" onClick={closeModal}>
              <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                  <h2>Resolve Request</h2>
                  <button className="close-btn" onClick={closeModal}>
                    <X size={24} />
                  </button>
                </div>

                <div className="modal-body">
                  <div className="request-details">
                    <p><strong>Member:</strong> {selectedRequest?.member_name}</p>
                    <p><strong>Request:</strong> {selectedRequest?.text}</p>
                  </div>

                  <div className="form-group">
                    <label>Reply to Member</label>
                    <textarea
                      value={reply}
                      onChange={(e) => setReply(e.target.value)}
                      rows="4"
                      placeholder="Enter your reply..."
                    />
                  </div>
                </div>

                <div className="modal-actions">
                  <button className="btn-secondary" onClick={closeModal}>
                    Cancel
                  </button>
                  <button className="btn-primary" onClick={submitResolve}>
                    Submit Resolution
                  </button>
                </div>
              </div>
            </div>
          )}

          <Footer />
        </main>
      </div>
    </div>
  );
};

export default RoutineRequests;