import React, { useState } from 'react';
import dietService from '../../services/dietService';
import { useAuth } from '../../context/AuthContext';

const MealLogger = () => {
    const { user } = useAuth();
    const [image, setImage] = useState(null);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleImageChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setImage(e.target.files[0]);
        }
    };

    const handleLog = async () => {
        if (!image) return;
        setLoading(true);

        const formData = new FormData();
        formData.append('image', image);
        formData.append('username', user.username);

        try {
            const response = await dietService.logMeal(formData);
            setResult(response.analysis);
            alert("Meal logged successfully!");
        } catch (error) {
            console.error("Logging failed", error);
            alert("Failed to log meal");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="meal-logger-container p-4 bg-gray-800 rounded-lg shadow-lg text-white">
            <h2 className="text-2xl font-bold mb-4">Meal Logger (AI Vision)</h2>

            <div className="mb-6">
                <label className="block mb-2 text-sm font-medium">Capture Meal Photo</label>
                <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="block w-full text-sm text-gray-400
            file:mr-4 file:py-2 file:px-4
            file:rounded-full file:border-0
            file:text-sm file:font-semibold
            file:bg-purple-600 file:text-white
            hover:file:bg-purple-700"
                />
            </div>

            <button
                onClick={handleLog}
                disabled={!image || loading}
                className={`w-full py-2 px-4 rounded font-bold ${!image || loading
                        ? 'bg-gray-600 cursor-not-allowed'
                        : 'bg-purple-500 hover:bg-purple-600'
                    }`}
            >
                {loading ? 'Analyzing & Logging...' : 'Log Meal'}
            </button>

            {result && (
                <div className="mt-6 p-4 bg-gray-700 rounded border border-gray-600">
                    <h3 className="text-xl font-bold mb-2 text-green-400">Log Success</h3>
                    <p><strong>Detected:</strong> {result.item}</p>
                    <p><strong>Calories:</strong> {result.calories} kcal</p>
                    <div className="mt-2 text-sm text-gray-400">
                        Macros: P: {result.macros.protein}g | C: {result.macros.carbs}g | F: {result.macros.fats}g
                    </div>
                </div>
            )}
        </div>
    );
};

export default MealLogger;
