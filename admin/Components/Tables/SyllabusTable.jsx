'use client'
import React, { useState } from 'react';
import SyllabusCreationForm from '../Forms/SyllabusCreationForm';
import { axiosInstance } from '../../axios/axiosInstance';

const SyllabusTable = ({ syllabuses, fetchSyllabus, loading, page, setPage, pagination }) => {
    const [showForm, setShowForm] = useState(false);
    const [editData, setEditData] = useState(null);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this syllabus sentence?")) return;
        try {
            const res = await axiosInstance.delete(`/syllabus/delete/${id}`);
            if (res.data.status) {
                fetchSyllabus();
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleEdit = (data) => {
        setEditData(data);
        setShowForm(true);
    };

    const handleAddNew = () => {
        setEditData(null);
        setShowForm(true);
    };

    return (
        <div className="w-full">
            {/* Modal Overlay for Add/Edit */}
            {showForm && (
                <div className="fixed! inset-0! z-[100]! flex! items-center! justify-center! bg-black/40! backdrop-blur-sm! p-4! animate-fade-in!">
                    <div className="bg-slate-50/90! backdrop-blur-xl! border! border-white/60! p-8! rounded-3xl! shadow-2xl! relative! w-full! max-w-2xl! transform! transition-all!">
                        <div className="flex! justify-between! items-center! mb-6!">
                            <h3 className="text-2xl! font-bold! bg-gradient-to-r! from-[#159A8F]! to-[#4A8EFF]! bg-clip-text! text-transparent!">
                                {editData ? "Edit Sentence" : "Add New Sentence"}
                            </h3>
                            <button
                                onClick={() => setShowForm(false)}
                                className="text-slate-500! hover:text-slate-800! bg-white/60! hover:bg-white! p-2! rounded-full! shadow-sm! transition-all!"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                            </button>
                        </div>
                        <SyllabusCreationForm
                            editData={editData}
                            fetchSyllabus={fetchSyllabus}
                            closeForm={() => setShowForm(false)}
                        />
                    </div>
                </div>
            )}

            {/* Top Action Bar */}
            <div className="flex! justify-end! mb-6!">
                <button
                    onClick={handleAddNew}
                    className="bg-gradient-to-r! from-[#F83965]! to-[#4A8EFF]! text-white! font-bold! py-3! px-6! rounded-2xl! shadow-lg! hover:shadow-xl! transform! hover:-translate-y-1! transition-all!"
                >
                    + Add New Sentence
                </button>
            </div>

            <div className='bg-white/30 backdrop-blur-md rounded-3xl shadow-xl 
            
            overflow-hidden border border-white/60'>
                <div className='overflow-x-auto h-[57vh] overflow-y-auto '>
                    <table className='w-full text-left border-collapse'>
                        <thead className=' sticky top-0 ' >
                            <tr className='bg-gradient-to-r from-[#159A8F] to-[#4A8EFF] text-white shadow-sm'>
                                <th className='p-4 text-center font-semibold rounded-tl-xl'>SI No</th>
                                <th className='p-4 text-center font-semibold'>Practice Sentence</th>
                                <th className='p-4 text-center font-semibold'>Difficulty</th>
                                <th className='p-4 text-center font-semibold rounded-tr-xl'>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="4" className="text-center py-10">
                                        <div className="inline-block w-8 h-8 border-4 border-blue-400 border-t-blue-600 rounded-full animate-spin"></div>
                                    </td>
                                </tr>
                            ) : syllabuses?.length > 0 ? (
                                syllabuses.map((item, index) => (
                                    <tr
                                        key={item._id}
                                        className='border-b border-white/40 hover:bg-white/50 transition-colors duration-200'
                                    >
                                        <td className='p-4 text-center text-slate-700 font-medium'>{(page - 1) * 10 + index + 1}</td>
                                        <td className='p-4 text-slate-700 max-w-md truncate'>{item.sentence}</td>
                                        <td className='p-4 text-center'>
                                            <span className={`px-3 py-1 text-xs font-bold rounded-full ${item.difficulty === 'Beginner' ? 'bg-green-100 text-green-700 border border-green-200' :
                                                item.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700 border border-yellow-200' :
                                                    'bg-red-100 text-red-700 border border-red-200'
                                                }`}>
                                                {item.difficulty}
                                            </span>
                                        </td>
                                        <td className='p-4 text-center space-x-3! '>
                                            <button
                                                onClick={() => handleEdit(item)}
                                                className='text-blue-500 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 p-2 rounded-lg! transition-colors'
                                                title="Edit"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>
                                            </button>
                                            <button
                                                onClick={() => handleDelete(item._id)}
                                                className='text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 p-2 rounded-lg! transition-colors'
                                                title="Delete"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className='p-8 text-center text-slate-500 font-medium'>
                                        No practice sentences found. Click "Add New Sentence" to create one.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            {pagination && (
                <div className="flex flex-col md:flex-row justify-between items-center mt-6 p-4 bg-white/40 backdrop-blur-md rounded-2xl border border-white/60 shadow-sm">
                    <span className="text-sm text-slate-600 font-semibold md:mb-0">
                        Showing page {page} of {pagination.pages} ({pagination.count} total sentences)
                    </span>
                    <div className="flex gap-3">
                        <button
                            onClick={() => setPage(page - 1)}
                            disabled={!pagination.hasPrevious}
                            className="px-5 py-2.5 bg-white hover:bg-[#159A8F]/10 text-slate-700 hover:text-[#159A8F] font-bold rounded-xl! shadow-sm border border-slate-200 disabled:opacity-50 disabled:hover:bg-white disabled:hover:text-slate-700 transition-all"
                        >
                            Previous
                        </button>
                        <button
                            onClick={() => setPage(page + 1)}
                            disabled={!pagination.hasNext}
                            className="px-5 py-2.5 bg-white hover:bg-[#4A8EFF]/10 text-slate-700 hover:text-[#4A8EFF] font-bold rounded-xl! shadow-sm border border-slate-200 disabled:opacity-50 disabled:hover:bg-white disabled:hover:text-slate-700 transition-all"
                        >
                            Next
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SyllabusTable;
