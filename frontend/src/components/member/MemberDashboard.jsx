import React, { useState, useEffect } from 'react';
import Navbar from '../common/Navbar';
import Sidebar from '../common/Sidebar';
import Footer from '../common/Footer';
import { useAuth } from '../../context/AuthContext';
import { workoutService } from '../../services/workoutService';
import { noticeService } from '../../services/noticeService';
import { FileText, Bell, Send, Target } from 'lucide-react';
import { Link } from 'react-router-dom';

const MemberDashboard = () => {
  const { user } = useAuth();
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // In a real app, you'd get the member ID from user context
      const noticesRes = await noticeService.getAllNotices();
      setNotices(noticesRes.notices?.slice(0, 3) || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-content">
        <Sidebar role="member" />
        <main className="main-content">
          <div className="page-header">
            <h1>Welcome back, {user?.username}! 💪</h1>
            <p>Your fitness journey continues here</p>
          </div>

          <div className="member-stats-grid">
            <Link to="/member/workout" className="member-stat-card">
              <div className="stat-icon workout">
                <FileText size={32} />
              </div>
              <div className="stat-info">
                <h3>My Workout Plan</h3>
                <p>View your personalized plan</p>
              </div>
            </Link>

            <Link to="/member/request" className="member-stat-card">
              <div className="stat-icon request">
                <Send size={32} />
              </div>
              <div className="stat-info">
                <h3>Request Changes</h3>
                <p>Modify your routine</p>
              </div>
            </Link>

            <Link to="/member/notices" className="member-stat-card">
              <div className="stat-icon notices">
                <Bell size={32} />
              </div>
              <div className="stat-info">
                <h3>Gym Notices</h3>
                <p>{notices.length} new notices</p>
              </div>
            </Link>

            <Link to="/member/profile" className="member-stat-card">
              <div className="stat-icon profile">
                <Target size={32} />
              </div>
              <div className="stat-info">
                <h3>My Profile</h3>
                <p>View and update</p>
              </div>
            </Link>


            <Link to="/member/diet" className="member-stat-card">
              <div className="stat-icon diet">
                <span role="img" aria-label="diet">🥗</span>
              </div>
              <div className="stat-info">
                <h3>Diet Plan</h3>
                <p>Meals & Macros</p>
              </div>
            </Link>

            <Link to="/member/physique" className="member-stat-card">
              <div className="stat-icon physique">
                <span role="img" aria-label="physique">💪</span>
              </div>
              <div className="stat-info">
                <h3>Physique AI</h3>
                <p>Analyze Body Type</p>
              </div>
            </Link>

            <Link to="/member/meal-log" className="member-stat-card">
              <div className="stat-icon meal">
                <span role="img" aria-label="meal">📸</span>
              </div>
              <div className="stat-info">
                <h3>Log Meal</h3>
                <p>Track Calories</p>
              </div>
            </Link>
          </div>

          <div className="dashboard-widgets">
            <div className="widget">
              <h2>Recent Notices</h2>
              {notices.length === 0 ? (
                <p className="empty-state">No notices available</p>
              ) : (
                <div className="notices-list">
                  {notices.map((notice) => (
                    <div key={notice.id} className="notice-item">
                      <h4>{notice.title}</h4>
                      <p>{notice.message}</p>
                      <span className="notice-date">{notice.created_at}</span>
                    </div>
                  ))}
                </div>
              )}
              <Link to="/member/notices" className="widget-link">
                View All Notices →
              </Link>
            </div>

            <div className="widget">
              <h2>Fitness Tips</h2>
              <div className="tips-list">
                <div className="tip-item">
                  <h4>💧 Stay Hydrated</h4>
                  <p>Drink water before, during, and after workouts</p>
                </div>
                <div className="tip-item">
                  <h4>🍎 Nutrition Matters</h4>
                  <p>Combine exercise with a balanced diet for best results</p>
                </div>
                <div className="tip-item">
                  <h4>😴 Rest & Recovery</h4>
                  <p>Your muscles grow during rest, not during exercise</p>
                </div>
              </div>
            </div>
          </div>

          <Footer />
        </main>
      </div >
    </div >
  );
};

export default MemberDashboard;