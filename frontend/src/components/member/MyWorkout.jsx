import React, { useState, useEffect } from 'react';
import Navbar from '../common/Navbar';
import Sidebar from '../common/Sidebar';
import Footer from '../common/Footer';
import Loader from '../common/Loader';
import { workoutService } from '../../services/workoutService';
import { memberService } from '../../services/memberService';
import { toast } from 'react-toastify';
import { FileText, Calendar } from 'lucide-react';

const MyWorkout = () => {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedWorkout, setSelectedWorkout] = useState(null);

  useEffect(() => {
    fetchWorkouts();
  }, []);

  const fetchWorkouts = async () => {
    try {
      // In a real app, get member ID from auth context
      // For demo, we'll get all members and use the first one
      const membersRes = await memberService.getAllMembers();
      if (membersRes.members && membersRes.members.length > 0) {
        const memberId = membersRes.members[0].id;
        const response = await workoutService.getMemberWorkouts(memberId);
        setWorkouts(response.workout_plans || []);
        if (response.workout_plans?.length > 0) {
          setSelectedWorkout(response.workout_plans[0]);
        }
      }
    } catch (error) {
      toast.error('Failed to fetch workout plans');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader message="Loading your workout plan..." />;

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-content">
        <Sidebar role="member" />
        <main className="main-content">
          <div className="page-header">
            <h1>My Workout Plan</h1>
            <p>Your personalized fitness routine</p>
          </div>

          {workouts.length === 0 ? (
            <div className="empty-state-card">
              <FileText size={64} />
              <h2>No Workout Plan Yet</h2>
              <p>Your trainer will create a personalized workout plan for you soon.</p>
            </div>
          ) : (
            <div className="workout-container">
              <div className="workout-sidebar">
                <h3>Workout History</h3>
                <div className="workout-list">
                  {workouts.map((workout) => (
                    <div
                      key={workout.id}
                      className={`workout-item ${selectedWorkout?.id === workout.id ? 'active' : ''}`}
                      onClick={() => setSelectedWorkout(workout)}
                    >
                      <Calendar size={16} />
                      <span>{workout.month}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="workout-content">
                {selectedWorkout && (
                  <>
                    <div className="workout-header">
                      <h2>Workout Plan - {selectedWorkout.month}</h2>
                      <span className="workout-date">
                        Created: {selectedWorkout.created_at}
                      </span>
                    </div>
                    <pre className="workout-plan">{selectedWorkout.plan_text}</pre>
                    
                    <div className="workout-actions">
                      <button
                        className="btn-primary"
                        onClick={() => window.print()}
                      >
                        Print Plan
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          <Footer />
        </main>
      </div>
    </div>
  );
};

export default MyWorkout;