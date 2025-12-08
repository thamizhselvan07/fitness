import React, { useState, useEffect } from 'react';
import Navbar from '../common/Navbar';
import Sidebar from '../common/Sidebar';
import Footer from '../common/Footer';
import { memberService } from '../../services/memberService';
import { equipmentService } from '../../services/equipmentService';
import { routineService } from '../../services/routineService';
import { Users, Dumbbell, MessageSquare, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalMembers: 0,
    totalEquipment: 0,
    pendingRequests: 0,
    activeMembers: 0
  });
  // Removed unused loading variable

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [membersRes, equipmentRes, requestsRes] = await Promise.all([
        memberService.getAllMembers(),
        equipmentService.getAllEquipment(),
        routineService.getAllRequests()
      ]);

      const activeMembers = membersRes.members?.filter(m => m.is_active).length || 0;
      const pendingRequests = requestsRes.requests?.filter(r => !r.solved).length || 0;

      setStats({
        totalMembers: membersRes.members?.length || 0,
        totalEquipment: equipmentRes.equipment?.length || 0,
        pendingRequests: pendingRequests,
        activeMembers: activeMembers
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const chartData = [
    { name: 'Mon', members: 45 },
    { name: 'Tue', members: 52 },
    { name: 'Wed', members: 48 },
    { name: 'Thu', members: 55 },
    { name: 'Fri', members: 60 },
    { name: 'Sat', members: 35 },
    { name: 'Sun', members: 30 }
  ];

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-content">
        <Sidebar role="admin" />
        <main className="main-content">
          <div className="page-header">
            <h1>Admin Dashboard</h1>
            <p>Welcome back! Here's what's happening in your gym.</p>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon users">
                <Users size={32} />
              </div>
              <div className="stat-info">
                <h3>Total Members</h3>
                <p className="stat-number">{stats.totalMembers}</p>
                <span className="stat-badge">{stats.activeMembers} Active</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon equipment">
                <Dumbbell size={32} />
              </div>
              <div className="stat-info">
                <h3>Equipment</h3>
                <p className="stat-number">{stats.totalEquipment}</p>
                <span className="stat-badge">Items</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon requests">
                <MessageSquare size={32} />
              </div>
              <div className="stat-info">
                <h3>Pending Requests</h3>
                <p className="stat-number">{stats.pendingRequests}</p>
                <span className="stat-badge">Need Action</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon traffic">
                <TrendingUp size={32} />
              </div>
              <div className="stat-info">
                <h3>AI Models</h3>
                <p className="stat-number">Active</p>
                <span className="stat-badge">2 Trained</span>
              </div>
            </div>
          </div>

          <div className="chart-container">
            <h2>Weekly Member Attendance</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="members" fill="#4f46e5" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <Footer />
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;