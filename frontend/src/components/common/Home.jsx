import React from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell, TrendingUp, Users, Brain, Zap, Activity, ArrowRight } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: <Users size={32} />,
      title: 'Member Management',
      description: 'Track and manage gym members with ease'
    },
    {
      icon: <Dumbbell size={32} />,
      title: 'Equipment Tracking',
      description: 'Monitor equipment usage and availability'
    },
    {
      icon: <Brain size={32} />,
      title: 'AI Workouts',
      description: 'Generate personalized workout plans using AI'
    },
    {
      icon: <TrendingUp size={32} />,
      title: 'Traffic Prediction',
      description: 'Predict gym crowding with machine learning'
    },
    {
      icon: <Activity size={32} />,
      title: 'Performance Analytics',
      description: 'Track member progress and statistics'
    },
    {
      icon: <Zap size={32} />,
      title: 'Churn Prediction',
      description: 'Identify at-risk members before they leave'
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-icon">
            <Dumbbell size={80} />
          </div>
          <h1 className="hero-title">Gym Management System</h1>
          <p className="hero-subtitle">AI-Powered Fitness & Workout Management Platform</p>
          <p className="hero-description">
            Revolutionize your gym operations with intelligent member management, 
            predictive analytics, and personalized AI-generated workout plans.
          </p>
          
          <div className="hero-buttons">
            <Link to="/login" className="btn btn-primary btn-large">
              <span>Get Started</span>
              <ArrowRight size={20} />
            </Link>
            <Link to="/admin" className="btn btn-secondary btn-large">
              Admin Access
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-header">
          <h2>Powerful Features</h2>
          <p>Everything you need to run a modern fitness center</p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits-section">
        <div className="benefits-container">
          <div className="benefits-content">
            <h2>Why Choose Our Platform?</h2>
            <ul className="benefits-list">
              <li>
                <span className="check-icon">✓</span>
                <div>
                  <h4>Intelligent Analytics</h4>
                  <p>Make data-driven decisions with predictive insights</p>
                </div>
              </li>
              <li>
                <span className="check-icon">✓</span>
                <div>
                  <h4>Easy Integration</h4>
                  <p>Seamlessly integrate with existing systems</p>
                </div>
              </li>
              <li>
                <span className="check-icon">✓</span>
                <div>
                  <h4>24/7 Support</h4>
                  <p>Comprehensive support and documentation</p>
                </div>
              </li>
              <li>
                <span className="check-icon">✓</span>
                <div>
                  <h4>Scalable Solution</h4>
                  <p>Grows with your business needs</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="benefits-image">
            <div className="placeholder-image">
              <Activity size={120} />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Transform Your Gym?</h2>
          <p>Start managing your fitness center more efficiently today</p>
          <div className="cta-buttons">
            <Link to="/login" className="btn btn-primary btn-large">
              Login Now
            </Link>
            <Link to="/member" className="btn btn-outline btn-large">
              Member Portal
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="home-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>About</h4>
            <p>Modern gym management solution powered by AI</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/admin">Admin</Link></li>
              <li><Link to="/member">Members</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>support@gymmanagement.com</p>
            <p>+1 (800) GYM-TECH</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Gym Management System. All rights reserved. | Made with passion for fitness enthusiasts</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
