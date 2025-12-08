import React from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell } from 'lucide-react';

const Home = () => {
  return (
    <div className="home-container">
      <header className="home-header">
        <Dumbbell size={48} />
        <h1>Welcome to Gym Management System</h1>
        <p>AI-powered fitness & workout management</p>
      </header>

      <main className="home-actions">
        <Link to="/login" className="btn login-btn">Login</Link>
        <Link to="/admin" className="btn admin-btn">Admin Dashboard</Link>
        <Link to="/member" className="btn member-btn">Member Dashboard</Link>
      </main>
    </div>
  );
};

export default Home;
