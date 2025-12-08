import React, { useState, useEffect } from 'react';
import Navbar from '../common/Navbar';
import Sidebar from '../common/Sidebar';
import Footer from '../common/Footer';
import { noticeService } from '../../services/noticeService';
import { Bell } from 'lucide-react';

const ViewNotices = () => {
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const response = await noticeService.getAllNotices();
      setNotices(response.notices || []);
    } catch (error) {
      console.error('Failed to fetch notices');
    }
  };

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-content">
        <Sidebar role="member" />
        <main className="main-content">
          <div className="page-header">
            <h1>Gym Notices</h1>
            <p>Stay updated with the latest announcements</p>
          </div>

          {notices.length === 0 ? (
            <div className="empty-state-card">
              <Bell size={64} />
              <h2>No Notices</h2>
              <p>There are no notices available at the moment.</p>
            </div>
          ) : (
            <div className="notices-grid">
              {notices.map((notice) => (
                <div key={notice.id} className="notice-card member">
                  <div className="notice-icon">
                    <Bell size={24} />
                  </div>
                  <div className="notice-content">
                    <h3>{notice.title}</h3>
                    <p>{notice.message}</p>
                    <span className="notice-date">{notice.created_at}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          <Footer />
        </main>
      </div>
    </div>
  );
};

export default ViewNotices;