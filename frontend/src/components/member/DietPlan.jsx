import React, { useState, useEffect } from 'react';
import dietService from '../../services/dietService';
import { useAuth } from '../../context/AuthContext';

const DietPlan = () => {
    const { user } = useAuth();
    const [currentPlan, setCurrentPlan] = useState(null);
    const [loading, setLoading] = useState(false);
    const [generating, setGenerating] = useState(false);

    const fetchDiet = async () => {
        setLoading(true);
        try {
            const data = await dietService.getCurrentDiet(user.username);
            setCurrentPlan(data);
        } catch (error) {
            console.log("No active plan", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user?.username) {
            fetchDiet();
        }
    }, [user]);

    const handleGenerate = async () => {
        setGenerating(true);
        try {
            const result = await dietService.generateDietPlan(user.username);
            if (result.data) {
                // Refresh view
                await fetchDiet();
            }
        } catch (error) {
            console.error("Failed to generate", error);
            alert("Failed to generate diet plan");
        } finally {
            setGenerating(false);
        }
    };

    return (
        <div className="diet-plan-container space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white">My Diet Configuration</h2>
                {!currentPlan && (
                    <button
                        onClick={handleGenerate}
                        disabled={generating}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
                    >
                        {generating ? 'Generating AI Plan...' : 'Generate New Plan'}
                    </button>
                )}
            </div>

            {loading ? (
                <p className="text-gray-400">Loading diet plan...</p>
            ) : currentPlan ? (
                <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <h3 className="text-lg font-semibold text-blue-400">Target Macros</h3>
                            <div className="mt-2 space-y-1 text-gray-300">
                                <p>Calories: <span className="font-bold text-white">{currentPlan.plan.calories}</span></p>
                                <p>Protein: {currentPlan.plan.macros.p}g</p>
                                <p>Carbs: {currentPlan.plan.macros.c}g</p>
                                <p>Fats: {currentPlan.plan.macros.f}g</p>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-blue-400">Goal</h3>
                            <p className="text-white capitalize mt-2">{currentPlan.plan.goal}</p>
                        </div>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-4 border-b border-gray-700 pb-2">Daily Meals</h3>
                    <div className="space-y-4">
                        {currentPlan.meals.map((meal, idx) => (
                            <div key={idx} className="bg-gray-700 p-4 rounded flex justify-between items-center">
                                <div>
                                    <span className="text-sm text-green-400 uppercase font-bold">{meal.meal_type.replace('_', ' ')}</span>
                                    <h4 className="text-lg font-medium text-white">{meal.name}</h4>
                                </div>
                                <div className="text-right">
                                    <span className="text-yellow-400 font-bold">{meal.calories} kcal</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="text-center py-10 bg-gray-800 rounded-lg">
                    <p className="text-gray-400 mb-4">You don't have an active diet plan yet.</p>
                </div>
            )}
        </div>
    );
};

export default DietPlan;
