'use client'
import React from 'react'

const AssignmentTable = ({ data, loading, onViewSubmissions, onEdit, onDelete }) => {
    if (loading) {
        return (
            <div className="flex justify-center items-center h-48 bg-white/20 backdrop-blur rounded-2xl border border-white/40">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pink-500"></div>
            </div>
        )
    }

    if (!data || data.length === 0) {
        return (
            <div className="flex justify-center items-center h-48 bg-white/20 backdrop-blur rounded-2xl border border-white/40">
                <p className="text-gray-500 font-medium">No assignments found</p>
            </div>
        )
    }

    return (
        <div className='overflow-x-auto rounded-2xl h-[60vh] bg-white/30 backdrop-blur-xl border border-white/50 shadow-sm'>
            <table className='w-full text-left border-collapse'>
                <thead className=' sticky top-0 bg-white ' >
                    <tr className='bg-gradient-to-r from-pink-500/10 to-blue-500/10'>
                        <th className='p-4 text-sm font-bold text-gray-700'>Title</th>
                        <th className='p-4 text-sm font-bold text-gray-700'>Sentence</th>
                        <th className='p-4 text-sm font-bold text-gray-700'>Assigned To</th>
                        <th className='p-4 text-sm font-bold text-gray-700'>Due Date</th>
                        <th className='p-4 text-sm font-bold text-gray-700'>Status</th>
                        <th className='p-4 text-sm font-bold text-gray-700 text-center'>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((obj, index) => (
                        <tr key={index} className='group hover:bg-white/40 border-t border-white/40 transition-all'>
                            <td className='p-4'>
                                <p className='font-bold text-gray-800 text-sm'>{obj.title}</p>
                                <p className='text-xs text-gray-500 line-clamp-1'>{obj.task}</p>
                            </td>
                            <td className='p-4 text-sm font-medium text-gray-600 italic'>"{obj.sentence}"</td>
                            <td className='p-4'>
                                <span className='bg-blue-100 text-blue-700 text-xs font-bold px-2.5 py-1 rounded-full'>
                                    {obj.assignedUsers?.length || 0} Users
                                </span>
                            </td>
                            <td className='p-4 text-sm text-gray-600'>
                                {obj.dueDate ? new Date(obj.dueDate).toLocaleDateString() : 'No limit'}
                            </td>
                            <td className='p-4'>
                                <span className={`text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full border ${obj.status === 'active' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-gray-100 text-gray-700 border-gray-200'
                                    }`}>
                                    {obj.status}
                                </span>
                            </td>
                            <td className='p-4 text-center'>
                                <div className="flex items-center justify-center gap-2">
                                    <button
                                        onClick={() => onViewSubmissions(obj)}
                                        className='bg-white! hover:bg-gradient-to-r! hover:from-pink-500! hover:to-blue-600! hover:text-white! px-3! py-1.5! rounded-lg! text-[10px]! font-semibold! uppercase! shadow-sm! border! border-gray-200! transition-all! active:scale-95!'
                                    >
                                        Submissions
                                    </button>
                                    <button
                                        onClick={() => onEdit(obj)}
                                        className='p-2! bg-blue-50! text-blue-600! hover:bg-blue-600! hover:text-white! rounded-lg! transition-all! active:scale-95!'
                                        title="Edit Assignment"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>
                                    </button>
                                    <button
                                        onClick={() => onDelete(obj._id)}
                                        className='p-2! bg-red-50! text-red-600! hover:bg-red-600! hover:text-white! rounded-lg! transition-all! active:scale-95!'
                                        title="Delete Assignment"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default AssignmentTable
