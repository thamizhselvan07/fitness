import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './styles/App.css';

// Auth
import Login from './components/auth/Login';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Home from './components/common/Home';

// Admin
import AdminDashboard from './components/admin/Dashboard';
import MemberManagement from './components/admin/MemberManagement';
import EquipmentManagement from './components/admin/EquipmentManagement';
import WorkoutPlans from './components/admin/WorkoutPlans';
import RoutineRequests from './components/admin/RoutineRequests';
import NoticeBoard from './components/admin/NoticeBoard';
import MLModels from './components/admin/MLModels';
import TrafficPrediction from './components/admin/TrafficPrediction';

// Member
import MemberDashboard from './components/member/MemberDashboard';
import MyWorkout from './components/member/MyWorkout';
import RequestChange from './components/member/RequestChange';
import ViewNotices from './components/member/ViewNotices';
import Profile from './components/member/Profile';
import DietPlan from './components/member/DietPlan';
import PhysiqueAnalysis from './components/member/PhysiqueAnalysis';
import MealLogger from './components/member/MealLogger';

function App() {
  return (
    <Router>
      <div className="App">
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />

        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />

          {/* Admin Routes */}
          <Route path="/admin" element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          } />
          <Route path="/admin/members" element={
            <ProtectedRoute role="admin">
              <MemberManagement />
            </ProtectedRoute>
          } />
          <Route path="/admin/equipment" element={
            <ProtectedRoute role="admin">
              <EquipmentManagement />
            </ProtectedRoute>
          } />
          <Route path="/admin/workouts" element={
            <ProtectedRoute role="admin">
              <WorkoutPlans />
            </ProtectedRoute>
          } />
          <Route path="/admin/requests" element={
            <ProtectedRoute role="admin">
              <RoutineRequests />
            </ProtectedRoute>
          } />
          <Route path="/admin/notices" element={
            <ProtectedRoute role="admin">
              <NoticeBoard />
            </ProtectedRoute>
          } />
          <Route path="/admin/ml-models" element={
            <ProtectedRoute role="admin">
              <MLModels />
            </ProtectedRoute>
          } />
          <Route path="/admin/traffic" element={
            <ProtectedRoute role="admin">
              <TrafficPrediction />
            </ProtectedRoute>
          } />

          {/* Member Routes */}
          <Route path="/member" element={
            <ProtectedRoute role="member">
              <MemberDashboard />
            </ProtectedRoute>
          } />
          <Route path="/member/workout" element={
            <ProtectedRoute role="member">
              <MyWorkout />
            </ProtectedRoute>
          } />
          <Route path="/member/request" element={
            <ProtectedRoute role="member">
              <RequestChange />
            </ProtectedRoute>
          } />
          <Route path="/member/notices" element={
            <ProtectedRoute role="member">
              <ViewNotices />
            </ProtectedRoute>
          } />
          <Route path="/member/profile" element={
            <ProtectedRoute role="member">
              <Profile />
            </ProtectedRoute>
          } />

          {/* New Member Features */}
          <Route path="/member/diet" element={
            <ProtectedRoute role="member">
              <DietPlan />
            </ProtectedRoute>
          } />
          <Route path="/member/physique" element={
            <ProtectedRoute role="member">
              <PhysiqueAnalysis />
            </ProtectedRoute>
          } />
          <Route path="/member/meal-log" element={
            <ProtectedRoute role="member">
              <MealLogger />
            </ProtectedRoute>
          } />

          {/* Public Home and Login */}
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;