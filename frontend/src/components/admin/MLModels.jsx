import React, { useState, useEffect } from 'react';
import Navbar from '../common/Navbar';
import Sidebar from '../common/Sidebar';
import Footer from '../common/Footer';
import { aiService } from '../../services/aiService';
import { equipmentService } from '../../services/equipmentService';
import { toast } from 'react-toastify';
import { Brain, TrendingUp, Users, CheckCircle, XCircle, RefreshCw } from 'lucide-react';

const MLModels = () => {
  const [status, setStatus] = useState(null);
  const [usageCount, setUsageCount] = useState(0);
  const [training, setTraining] = useState({ traffic: false, churn: false });

  useEffect(() => {
    fetchStatus();
    fetchUsageCount();
  }, []);

  const fetchStatus = async () => {
    try {
      const response = await aiService.getStatus();
      setStatus(response.status);
    } catch (error) {
      toast.error('Failed to fetch AI status');
    }
  };

  const fetchUsageCount = async () => {
    try {
      const response = await equipmentService.getUsageData();
      setUsageCount(response.count || 0);
    } catch (error) {
      console.error('Failed to fetch usage count');
    }
  };

  const handleTrainTraffic = async () => {
    if (usageCount < 10) {
      toast.error('Need at least 10 equipment usage records to train the model');
      return;
    }

    setTraining({ ...training, traffic: true });
    try {
      const response = await aiService.trainTrafficModel();
      toast.success(response.message);
      fetchStatus();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Training failed');
    } finally {
      setTraining({ ...training, traffic: false });
    }
  };

  const handleTrainChurn = async () => {
    setTraining({ ...training, churn: true });
    try {
      const response = await aiService.trainChurnModel();
      toast.success(response.message);
      fetchStatus();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Training failed');
    } finally {
      setTraining({ ...training, churn: false });
    }
  };

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-content">
        <Sidebar role="admin" />
        <main className="main-content">
          <div className="page-header">
            <h1>ML Models Management</h1>
            <p>Train and manage machine learning models</p>
          </div>

          <div className="ml-models-grid">
            {/* Traffic Prediction Model */}
            <div className="ml-model-card">
              <div className="model-icon traffic">
                <TrendingUp size={32} />
              </div>
              <h3>Traffic Prediction Model</h3>
              <p>Predicts gym equipment crowding based on day, batch size, and month</p>
              
              <div className="model-status">
                <span className="status-label">Status:</span>
                {status?.traffic_model_trained ? (
                  <span className="status-badge trained">
                    <CheckCircle size={16} />
                    Trained
                  </span>
                ) : (
                  <span className="status-badge not-trained">
                    <XCircle size={16} />
                    Not Trained
                  </span>
                )}
              </div>

              <div className="model-info">
                <p><strong>Training Data:</strong> {usageCount} equipment usage records</p>
                <p><strong>Required:</strong> Minimum 10 records</p>
              </div>

              <button
                className="btn-primary"
                onClick={handleTrainTraffic}
                disabled={training.traffic || usageCount < 10}
              >
                {training.traffic ? (
                  <>
                    <RefreshCw size={20} className="spinning" />
                    Training...
                  </>
                ) : (
                  <>
                    <Brain size={20} />
                    {status?.traffic_model_trained ? 'Retrain Model' : 'Train Model'}
                  </>
                )}
              </button>

              {usageCount < 10 && (
                <p className="warning-text">
                  ⚠️ Add {10 - usageCount} more equipment usage records to train
                </p>
              )}
            </div>

            {/* Churn Prediction Model */}
            <div className="ml-model-card">
              <div className="model-icon churn">
                <Users size={32} />
              </div>
              <h3>Churn Prediction Model</h3>
              <p>Identifies members at risk of not renewing their membership</p>
              
              <div className="model-status">
                <span className="status-label">Status:</span>
                {status?.churn_model_trained ? (
                  <span className="status-badge trained">
                    <CheckCircle size={16} />
                    Trained
                  </span>
                ) : (
                  <span className="status-badge not-trained">
                    <XCircle size={16} />
                    Not Trained
                  </span>
                )}
              </div>

              <div className="model-info">
                <p><strong>Features:</strong> Attendance, routine changes, membership duration</p>
                <p><strong>Required:</strong> Minimum 10 attendance records</p>
              </div>

              <button
                className="btn-primary"
                onClick={handleTrainChurn}
                disabled={training.churn}
              >
                {training.churn ? (
                  <>
                    <RefreshCw size={20} className="spinning" />
                    Training...
                  </>
                ) : (
                  <>
                    <Brain size={20} />
                    {status?.churn_model_trained ? 'Retrain Model' : 'Train Model'}
                  </>
                )}
              </button>
            </div>

            {/* Workout Generator */}
            <div className="ml-model-card">
              <div className="model-icon workout">
                <Brain size={32} />
              </div>
              <h3>Workout Generator</h3>
              <p>AI-powered workout plan generator based on goals and experience</p>
              
              <div className="model-status">
                <span className="status-label">Status:</span>
                <span className="status-badge trained">
                  <CheckCircle size={16} />
                  Active
                </span>
              </div>

              <div className="model-info">
                <p><strong>Type:</strong> Rule-based AI system</p>
                <p><strong>Features:</strong> Goal, experience level, traffic awareness</p>
              </div>

              <div className="info-box">
                ℹ️ This model is always active and doesn't require training
              </div>
            </div>

            {/* Routine Modifier */}
            <div className="ml-model-card">
              <div className="model-icon modifier">
                <Brain size={32} />
              </div>
              <h3>Routine Modifier (NLP)</h3>
              <p>Natural language processing for workout routine modifications</p>
              
              <div className="model-status">
                <span className="status-label">Status:</span>
                <span className="status-badge trained">
                  <CheckCircle size={16} />
                  Active
                </span>
              </div>

              <div className="model-info">
                <p><strong>Type:</strong> Keyword-based NLP</p>
                <p><strong>Capabilities:</strong> Detects muscle groups, intensity changes</p>
              </div>

              <div className="info-box">
                ℹ️ This model is always active and doesn't require training
              </div>
            </div>
          </div>

          <Footer />
        </main>
      </div>
    </div>
  );
};

export default MLModels;