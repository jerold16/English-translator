'use client'
import React, { useState, useEffect } from 'react';
import { axiosInstance } from '../../axios/axiosInstance';


const SyllabusCreationForm = ({ editData, fetchSyllabus, closeForm }) => {
    const [sentence, setSentence] = useState('');
    const [difficulty, setDifficulty] = useState('Beginner');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (editData) {
            setSentence(editData.sentence);
            setDifficulty(editData.difficulty);
        }
    }, [editData]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        
        if (!sentence.trim()) {
            return setError('Sentence is required.');
        }

        setLoading(true);
        try {
            let res;
            if (editData) {
                res = await axiosInstance.put(`/syllabus/update/${editData._id}`, { sentence, difficulty });
            } else {
                res = await axiosInstance.post('/syllabus/add', { sentence, difficulty });
            }
            
            if (res.data.status) {
                fetchSyllabus();
                closeForm();
            } else {
                setError(res.data.message || 'Action failed.');
            }
        } catch (err) {
            console.error(err);
            setError('Server error occurred. Try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {error && <p className="text-red-500 bg-red-50 p-3 rounded-lg text-sm font-semibold">{error}</p>}
            
            <div className="flex flex-col">
                <label className="text-slate-700 font-bold mb-2">Practice Sentence</label>
                <textarea 
                    value={sentence}
                    onChange={(e) => setSentence(e.target.value)}
                    placeholder="Enter the English sentence for users to practice... e.g. 'The quick brown fox jumps over the lazy dog.'"
                    className="p-4 bg-white/70 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#159A8F] focus:outline-none min-h-[120px] transition-all resize-none shadow-inner"
                />
            </div>

            <div className="flex flex-col">
                <label className="text-slate-700 font-bold mb-2">Difficulty Tier</label>
                <select 
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    className="p-4 bg-white/70 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#4A8EFF] focus:outline-none transition-all shadow-sm"
                >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                </select>
            </div>

            <button 
                type="submit" 
                disabled={loading}
                className="mt-4 bg-gradient-to-r from-[#159A8F] to-[#4A8EFF] text-white font-bold py-3 px-6 rounded-xl shadow-md hover:shadow-lg transform active:scale-95 transition-all text-center disabled:opacity-50"
            >
                {loading ? 'Processing...' : editData ? 'Update Syllabus' : 'Save Syllabus'}
            </button>
        </form>
    );
};

export default SyllabusCreationForm;
