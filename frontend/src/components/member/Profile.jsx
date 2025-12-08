import React, { useState, useEffect } from 'react';
import Navbar from '../common/Navbar';
import Sidebar from '../common/Sidebar';
import Footer from '../common/Footer';
import { useAuth } from '../../context/AuthContext';
import { memberService } from '../../services/memberService';
import { User, Mail, Phone, Calendar, Target, TrendingUp } from 'lucide-react';

const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // In a real app, get current user's member profile
        const response = await memberService.getAllMembers();
        if (response.members && response.members.length > 0) {
          const memberData = response.members.find(m => m.username === user?.username);
          setProfile(memberData || response.members[0]);
        }
      } catch (error) {
        console.error('Failed to fetch profile');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [user]);

  const fetchProfile = async () => {
    try {
      // In a real app, get current user's member profile
      const response = await memberService.getAllMembers();
      if (response.members && response.members.length > 0) {
        const memberData = response.members.find(m => m.username === user?.username);
        setProfile(memberData || response.members[0]);
      }
    } catch (error) {
      console.error('Failed to fetch profile');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-content">
        <Sidebar role="member" />
        <main className="main-content">
          <div className="page-header">
            <h1>My Profile</h1>
            <p>Your membership and fitness information</p>
          </div>

          {profile && (
            <div className="profile-container">
              <div className="profile-card">
                <div className="profile-avatar">
                  <User size={64} />
                </div>
                <h2>{profile.full_name || profile.username}</h2>
                <span className={`member-status ${profile.is_active ? 'active' : 'inactive'}`}>
                  {profile.is_active ? 'Active Member' : 'Inactive'}
                </span>
              </div>

              <div className="profile-details-grid">
                <div className="detail-card">
                  <div className="detail-icon">
                    <Mail size={24} />
                  </div>
                  <div className="detail-info">
                    <span className="detail-label">Email</span>
                    <span className="detail-value">{profile.email || 'Not provided'}</span>
                  </div>
                </div>

                <div className="detail-card">
                  <div className="detail-icon">
                    <Phone size={24} />
                  </div>
                  <div className="detail-info">
                    <span className="detail-label">Phone</span>
                    <span className="detail-value">{profile.phone || 'Not provided'}</span>
                  </div>
                </div>

                <div className="detail-card">
                  <div className="detail-icon">
                    <Target size={24} />
                  </div>
                  <div className="detail-info">
                    <span className="detail-label">Fitness Goal</span>
                    <span className="detail-value">{profile.goal}</span>
                  </div>
                </div>

                <div className="detail-card">
                  <div className="detail-icon">
                    <TrendingUp size={24} />
                  </div>
                  <div className="detail-info">
                    <span className="detail-label">Experience Level</span>
                    <span className="detail-value">{profile.experience}</span>
                  </div>
                </div>

                <div className="detail-card">
                  <div className="detail-icon">
                    <Calendar size={24} />
                  </div>
                  <div className="detail-info">
                    <span className="detail-label">Batch Timing</span>
                    <span className="detail-value">{profile.batch}</span>
                  </div>
                </div>

                <div className="detail-card">
                  <div className="detail-icon">
                    <Calendar size={24} />
                  </div>
                  <div className="detail-info">
                    <span className="detail-label">Membership Status</span>
                    <span className="detail-value">
                      {profile.months_left} months remaining
                    </span>
                  </div>
                </div>
              </div>

              <div className="profile-stats">
                <h3>Physical Stats</h3>
                <div className="stats-grid">
                  <div className="stat-item">
                    <span className="stat-label">Age</span>
                    <span className="stat-value">{profile.age} years</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Member Since</span>
                    <span className="stat-value">{profile.created_at}</span>
                  </div>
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

export default Profile;