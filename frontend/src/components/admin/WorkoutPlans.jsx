import React, { useState, useEffect } from 'react';
import Navbar from '../common/Navbar';
import Sidebar from '../common/Sidebar';
import Footer from '../common/Footer';
import { memberService } from '../../services/memberService';
import { aiService } from '../../services/aiService';
import { workoutService } from '../../services/workoutService';
import { toast } from 'react-toastify';
import { Plus, Sparkles } from 'lucide-react';

const WorkoutPlans = () => {
  const [members, setMembers] = useState([]);
  const [selectedMember, setSelectedMember] = useState('');
  const [memberDetails, setMemberDetails] = useState(null);
  const [generatedPlan, setGeneratedPlan] = useState('');
  const [loading, setLoading] = useState(false);
  const [trafficLevel, setTrafficLevel] = useState(50);

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const response = await memberService.getAllMembers();
      setMembers(response.members || []);
    } catch (error) {
      toast.error('Failed to fetch members');
    }
  };

  const handleMemberChange = async (memberId) => {
    setSelectedMember(memberId);
    if (memberId) {
      try {
        const response = await memberService.getMemberById(memberId);
        setMemberDetails(response.member);
      } catch (error) {
        toast.error('Failed to fetch member details');
      }
    } else {
      setMemberDetails(null);
      setGeneratedPlan('');
    }
  };

  const handleGeneratePlan = async () => {
    if (!memberDetails) {
      toast.error('Please select a member first');
      return;
    }

    setLoading(true);
    try {
      const response = await aiService.generateWorkout(
        memberDetails.goal,
        memberDetails.experience,
        parseInt(trafficLevel)
      );
      setGeneratedPlan(response.workout);
      toast.success('Workout plan generated successfully!');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to generate workout plan');
    } finally {
      setLoading(false);
    }
  };

  const handleSavePlan = async () => {
    if (!selectedMember || !generatedPlan) {
      toast.error('Please generate a plan first');
      return;
    }

    try {
      await workoutService.saveWorkoutPlan({
        member_id: selectedMember,
        month: new Date().toISOString().split('T')[0],
        plan_text: generatedPlan
      });
      toast.success('Workout plan saved successfully!');
      setGeneratedPlan('');
      setSelectedMember('');
      setMemberDetails(null);
    } catch (error) {
      toast.error('Failed to save workout plan');
    }
  };

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-content">
        <Sidebar role="admin" />
        <main className="main-content">
          <div className="page-header">
            <h1>Generate Workout Plans</h1>
            <p>Use AI to create personalized workout plans for members</p>
          </div>

          <div className="workout-generator">
            <div className="form-section">
              <div className="form-group">
                <label>Select Member *</label>
                <select
                  value={selectedMember}
                  onChange={(e) => handleMemberChange(e.target.value)}
                  className="form-control"
                >
                  <option value="">Choose a member...</option>
                  {members.map((member) => (
                    <option key={member.id} value={member.id}>
                      {member.username} - {member.goal}
                    </option>
                  ))}
                </select>
              </div>

              {memberDetails && (
                <div className="member-info-card">
                  <h3>Member Details</h3>
                  <div className="info-grid">
                    <div><strong>Goal:</strong> {memberDetails.goal}</div>
                    <div><strong>Experience:</strong> {memberDetails.experience}</div>
                    <div><strong>Batch:</strong> {memberDetails.batch}</div>
                    <div><strong>Age:</strong> {memberDetails.age}</div>
                  </div>
                </div>
              )}

              <div className="form-group">
                <label>Traffic Level: {trafficLevel}%</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={trafficLevel}
                  onChange={(e) => setTrafficLevel(e.target.value)}
                  className="slider"
                />
                <small>Adjust based on predicted gym traffic</small>
              </div>

              <button
                className="btn-primary btn-generate"
                onClick={handleGeneratePlan}
                disabled={!selectedMember || loading}
              >
                <Sparkles size={20} />
                {loading ? 'Generating...' : 'Generate AI Workout Plan'}
              </button>
            </div>

            {generatedPlan && (
              <div className="plan-preview">
                <div className="plan-header">
                  <h3>Generated Workout Plan</h3>
                  <button className="btn-primary" onClick={handleSavePlan}>
                    <Plus size={20} />
                    Save Plan
                  </button>
                </div>
                <pre className="plan-content">{generatedPlan}</pre>
              </div>
            )}
          </div>

          <Footer />
        </main>
      </div>
    </div>
  );
};

export default WorkoutPlans;