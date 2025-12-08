import React, { useState, useEffect } from 'react';
import Navbar from '../common/Navbar';
import Sidebar from '../common/Sidebar';
import Footer from '../common/Footer';
import { routineService } from '../../services/routineService';
import { memberService } from '../../services/memberService';
import { toast } from 'react-toastify';
import { Send, MessageSquare } from 'lucide-react';

const RequestChange = () => {
  const [request, setRequest] = useState('');
  const [myRequests, setMyRequests] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchMyRequests();
  }, []);

  const fetchMyRequests = async () => {
    try {
      const response = await routineService.getAllRequests();
      // In a real app, filter by current user
      setMyRequests(response.requests || []);
    } catch (error) {
      console.error('Failed to fetch requests');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!request.trim()) {
      toast.error('Please enter your request');
      return;
    }

    setSubmitting(true);
    try {
      // In a real app, get member ID from auth context
      const membersRes = await memberService.getAllMembers();
      const memberId = membersRes.members[0]?.id;
      
      if (!memberId) {
        toast.error('Member not found');
        return;
      }

      await routineService.createRequest({
        member_id: memberId,
        text: request
      });
      
      toast.success('Request submitted successfully!');
      setRequest('');
      fetchMyRequests();
    } catch (error) {
      toast.error('Failed to submit request');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-content">
        <Sidebar role="member" />
        <main className="main-content">
          <div className="page-header">
            <h1>Request Routine Change</h1>
            <p>Let us know how you'd like to modify your workout</p>
          </div>

          <div className="request-container">
            <div className="request-form-card">
              <h2>
                <MessageSquare size={24} />
                Submit New Request
              </h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Describe your request:</label>
                  <textarea
                    value={request}
                    onChange={(e) => setRequest(e.target.value)}
                    rows="6"
                    placeholder="Example: I want to add more chest exercises and reduce cardio..."
                    disabled={submitting}
                  />
                  <small>
                    Be specific about what changes you want. Examples:
                    <ul>
                      <li>• "Add more chest workouts"</li>
                      <li>• "Increase intensity"</li>
                      <li>• "Focus more on legs"</li>
                      <li>• "Add cardio sessions"</li>
                    </ul>
                  </small>
                </div>

                <button type="submit" className="btn-primary" disabled={submitting}>
                  <Send size={20} />
                  {submitting ? 'Submitting...' : 'Submit Request'}
                </button>
              </form>
            </div>

            <div className="my-requests-card">
              <h2>My Requests</h2>
              {myRequests.length === 0 ? (
                <p className="empty-state">No requests submitted yet</p>
              ) : (
                <div className="requests-list">
                  {myRequests.map((req) => (
                    <div key={req.id} className={`request-item ${req.solved ? 'resolved' : 'pending'}`}>
                      <div className="request-header">
                        <span className={`status ${req.solved ? 'resolved' : 'pending'}`}>
                          {req.solved ? '✓ Resolved' : '⏳ Pending'}
                        </span>
                        <span className="request-date">{req.created_at}</span>
                      </div>
                      <p className="request-text">{req.text}</p>
                      {req.solved && req.reply && (
                        <div className="reply-section">
                          <strong>Trainer's Reply:</strong>
                          <p>{req.reply}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <Footer />
        </main>
      </div>
    </div>
  );
};

export default RequestChange;