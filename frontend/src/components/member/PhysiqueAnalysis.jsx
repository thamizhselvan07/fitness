import React, { useState } from 'react';
import { aiService } from '../../services/aiService';

const PhysiqueAnalysis = () => {
    const [image, setImage] = useState(null);
    const [analysis, setAnalysis] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleImageChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setImage(e.target.files[0]);
        }
    };

    const handleAnalyze = async () => {
        if (!image) return;

        setLoading(true);
        const formData = new FormData();
        formData.append('image', image);

        try {
            const result = await aiService.analyzePhysique(formData);
            setAnalysis(result.analysis);
        } catch (error) {
            console.error("Analysis failed", error);
            alert("Failed to analyze physique");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="physique-analysis-container p-4 bg-gray-800 rounded-lg shadow-lg text-white">
            <h2 className="text-2xl font-bold mb-4">AI Physique Analysis</h2>

            <div className="mb-6">
                <label className="block mb-2 text-sm font-medium">Upload Body Image</label>
                <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="block w-full text-sm text-gray-400
            file:mr-4 file:py-2 file:px-4
            file:rounded-full file:border-0
            file:text-sm file:font-semibold
            file:bg-blue-600 file:text-white
            hover:file:bg-blue-700"
                />
            </div>

            <button
                onClick={handleAnalyze}
                disabled={!image || loading}
                className={`w-full py-2 px-4 rounded font-bold ${!image || loading
                        ? 'bg-gray-600 cursor-not-allowed'
                        : 'bg-green-500 hover:bg-green-600'
                    }`}
            >
                {loading ? 'Analyzing...' : 'Analyze Physique'}
            </button>

            {analysis && (
                <div className="mt-6 p-4 bg-gray-700 rounded border border-gray-600">
                    <h3 className="text-xl font-bold mb-3 text-blue-400">Analysis Results</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-gray-400 text-sm">Body Type</p>
                            <p className="font-semibold text-lg">{analysis.body_type}</p>
                        </div>
                        <div>
                            <p className="text-gray-400 text-sm">Est. Body Fat</p>
                            <p className="font-semibold text-lg">{analysis.estimated_body_fat}</p>
                        </div>
                    </div>
                    <div className="mt-4">
                        <p className="text-gray-400 text-sm">Recommendation</p>
                        <p className="italic">{analysis.recommendation}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PhysiqueAnalysis;
