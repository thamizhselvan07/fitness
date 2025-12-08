import React, { useState } from 'react';
import Navbar from '../common/Navbar';
import Sidebar from '../common/Sidebar';
import Footer from '../common/Footer';
import { aiService } from '../../services/aiService';
import { toast } from 'react-toastify';
import { TrendingUp, Calendar, Users, CalendarDays } from 'lucide-react';
import { DAYS_OF_WEEK, MONTHS } from '../../utils/constants';

const TrafficPrediction = () => {
  const [formData, setFormData] = useState({
    day: 1,
    batch: 50,
    month: new Date().getMonth() + 1
  });
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    setLoading(true);
    try {
      const response = await aiService.predictTraffic(
        formData.day,
        formData.batch,
        formData.month
      );
      setPrediction(response);
      toast.success('Prediction generated successfully');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Prediction failed. Train the model first.');
    } finally {
      setLoading(false);
    }
  };

  const getTrafficLevel = (load) => {
    if (load >= 80) return { level: 'Very High', color: 'danger' };
    if (load >= 60) return { level: 'High', color: 'warning' };
    if (load >= 40) return { level: 'Moderate', color: 'info' };
    return { level: 'Low', color: 'success' };
  };

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-content">
        <Sidebar role="admin" />
        <main className="main-content">
          <div className="page-header">
            <h1>Traffic Prediction</h1>
            <p>Predict gym equipment crowding using ML</p>
          </div>

          <div className="traffic-prediction-container">
            <div className="prediction-form-card">
              <h2>
                <TrendingUp size={24} />
                Predict Equipment Traffic
              </h2>

              <div className="form-group">
                <label>
                  <Calendar size={20} />
                  Day of Week
                </label>
                <select
                  value={formData.day}
                  onChange={(e) => setFormData({...formData, day: e.target.value})}
                >
                  {DAYS_OF_WEEK.map(day => (
                    <option key={day.value} value={day.value}>{day.label}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>
                  <Users size={20} />
                  Batch Size
                </label>
                <input
                  type="number"
                  value={formData.batch}
                  onChange={(e) => setFormData({...formData, batch: e.target.value})}
                  min="1"
                  max="100"
                />
                <small>Number of members in the batch</small>
              </div>

              <div className="form-group">
                <label>
                  <CalendarDays size={20} />
                  Month
                </label>
                <select
                  value={formData.month}
                  onChange={(e) => setFormData({...formData, month: e.target.value})}
                >
                  {MONTHS.map(month => (
                    <option key={month.value} value={month.value}>{month.label}</option>
                  ))}
                </select>
              </div>

              <button
                className="btn-primary btn-large"
                onClick={handlePredict}
                disabled={loading}
              >
                {loading ? 'Predicting...' : 'Predict Traffic'}
              </button>
            </div>

            {prediction && (
              <div className="prediction-result-card">
                <h2>Prediction Result</h2>
                
                <div className="prediction-display">
                  <div className="traffic-meter">
                    <div
                      className={`traffic-fill ${getTrafficLevel(prediction.prediction).color}`}
                      style={{ width: `${prediction.prediction}%` }}
                    />
                  </div>
                  <div className="traffic-value">
                    <span className="value-number">{Math.round(prediction.prediction)}%</span>
                    <span className={`value-label ${getTrafficLevel(prediction.prediction).color}`}>
                      {getTrafficLevel(prediction.prediction).level} Traffic
                    </span>
                  </div>
                </div>

                <div className="prediction-details">
                  <h3>Input Parameters</h3>
                  <ul>
                    <li>
                      <strong>Day:</strong> {DAYS_OF_WEEK.find(d => d.value == prediction.parameters.day_of_week)?.label}
                    </li>
                    <li>
                      <strong>Batch Size:</strong> {prediction.parameters.batch_size} members
                    </li>
                    <li>
                      <strong>Month:</strong> {MONTHS.find(m => m.value == prediction.parameters.month)?.label}
                    </li>
                  </ul>
                </div>

                <div className="recommendations">
                  <h3>Recommendations</h3>
                  {prediction.prediction > 70 ? (
                    <ul>
                      <li>⚠️ High traffic expected. Consider:</li>
                      <li>• Encouraging members to use free weights instead of machines</li>
                      <li>• Scheduling additional staff for assistance</li>
                      <li>• Opening alternative batch timings</li>
                      <li>• Promoting off-peak hours with discounts</li>
                    </ul>
                  ) : (
                    <ul>
                      <li>✅ Normal to low traffic expected</li>
                      <li>• Ideal time for personalized training sessions</li>
                      <li>• Good opportunity for equipment maintenance</li>
                      <li>• Recommend this time slot to new members</li>
                    </ul>
                  )}
                </div>
              </div>
            )}
          </div>

          <Footer />
        </main>
      </div>
    </div>
  );
};

export default TrafficPrediction;