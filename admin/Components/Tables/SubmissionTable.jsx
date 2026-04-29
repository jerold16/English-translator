'use client'
import React, { useState } from 'react'
import { gradeSubmissionAPI } from '../../axios/apiCalls'
import { toast } from 'react-toastify'

const SubmissionTable = ({ data, loading, onGraded }) => {
    const [gradingId, setGradingId] = useState(null)
    const [gradeData, setGradeData] = useState({ marks: '', feedback: '' })
    const [submitting, setSubmitting] = useState(false)

    if (loading) {
        return <div className="p-12 text-center text-slate-500 font-bold animate-pulse">Loading submissions...</div>
    }

    if (!data || data.length === 0) {
        return <div className="p-12 text-center text-slate-400 font-medium">No submissions recorded yet for this assignment.</div>
    }

    const handleGradeSubmit = async (e) => {
        e.preventDefault()
        setSubmitting(true)
        try {
            const res = await gradeSubmissionAPI(gradingId, gradeData)
            console.log(res, 'grade submission');

            if (res.success) {
                toast.success("Graded successfully")
                onGraded()
                setGradingId(null)
                setGradeData({ marks: '', feedback: '' })
            }
        } catch (err) {
            toast.error("Error grading submission")
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <div className='overflow-x-auto rounded-3xl bg-white/40 border border-white/60 shadow-xl'>
            <table className='w-full text-left'>
                <thead>
                    <tr className='bg-slate-50/50 border-b border-slate-100'>
                        <th className='p-6 text-xs font-semibold uppercase tracking-widest text-slate-500'>Student</th>
                        <th className='p-6 text-xs font-semibold uppercase tracking-widest text-slate-500'>Recording</th>
                        <th className='p-6 text-xs font-semibold uppercase tracking-widest text-slate-500'>Status</th>
                        <th className='p-6 text-xs font-semibold uppercase tracking-widest text-slate-500'>Marks</th>
                        <th className='p-6 text-xs font-semibold uppercase tracking-widest text-slate-500 text-center'>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((sub, index) => (
                        <tr key={index} className='border-b border-slate-50 hover:bg-white/60 transition-all'>
                            <td className='p-6'>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-500 to-blue-600 flex items-center justify-center text-white font-semibold text-sm shadow-sm">
                                        {sub.userId?.fullName?.charAt(0) || 'U'}
                                    </div>
                                    <div>
                                        <p className='font-bold text-slate-800 text-sm'>{sub.userId?.fullName}</p>
                                        <p className='text-[10px] text-slate-400 font-bold'>{sub.userId?.email}</p>
                                    </div>
                                </div>
                            </td>
                            <td className='p-6'>
                                <audio src={sub.audioUrl} controls className="h-8 w-48 opacity-80 hover:opacity-100 transition-all scale-90 -ml-4" />
                            </td>
                            <td className='p-6'>
                                <span className={`text-[10px] uppercase font-semibold px-3 py-1 rounded-full border ${sub.status === 'graded' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-yellow-100 text-yellow-700 border-yellow-200'
                                    }`}>
                                    {sub.status}
                                </span>
                            </td>
                            <td className='p-6'>
                                {sub.status === 'graded' ? (
                                    <div className="flex flex-col">
                                        <span className="text-lg font-semibold text-slate-800">{sub.marks}<span className="text-xs text-slate-400">/100</span></span>
                                        <span className="text-[10px] text-slate-400 italic font-medium truncate max-w-[120px]" title={sub.feedback}>{sub.feedback}</span>
                                    </div>
                                ) : (
                                    <span className="text-slate-300 italic text-xs">Waiting</span>
                                )}
                            </td>
                            <td className='p-6 text-center'>
                                <button
                                    onClick={() => {
                                        setGradingId(sub._id)
                                        setGradeData({ marks: sub.marks || '', feedback: sub.feedback || '' })
                                    }}
                                    className='bg-slate-800 text-white hover:bg-black px-5 py-2 rounded-xl! text-[10px] font-semibold uppercase tracking-widest shadow-sm transition-all active:scale-95'
                                >
                                    Grade
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Grading Sidebar/Modal Overlay */}
            {gradingId && (
                <div className="fixed inset-0 z-[110] flex items-center justify-end bg-slate-900/40 backdrop-blur-sm p-4">
                    <div className="bg-white h-full w-full max-w-md rounded-[2.5rem] shadow-2xl p-10 relative flex flex-col animate-in slide-in-from-right duration-300">
                        <button
                            onClick={() => setGradingId(null)}
                            className="absolute top-8 right-8 text-slate-400 hover:text-slate-800 transition-all"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                        </button>

                        <h3 className="text-2xl font-semibold text-slate-800 mb-8 mt-4">Review Submission</h3>

                        <div className="bg-slate-50 p-6 rounded-3xl mb-8 border border-slate-100 shadow-inner">
                            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-4">Original Recording</p>
                            <audio src={data.find(s => s._id === gradingId)?.audioUrl} controls className="w-full" />
                        </div>

                        <form onSubmit={handleGradeSubmit} className="flex flex-col gap-6 flex-1">
                            <div className="flex flex-col">
                                <label className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">Marks (out of 100)</label>
                                <input
                                    type="number" max="100" min="0" required
                                    value={gradeData.marks}
                                    onChange={(e) => setGradeData({ ...gradeData, marks: e.target.value })}
                                    className="p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-xl"
                                />
                            </div>

                            <div className="flex flex-col flex-1">
                                <label className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">Feedback to Student</label>
                                <textarea
                                    value={gradeData.feedback}
                                    onChange={(e) => setGradeData({ ...gradeData, feedback: e.target.value })}
                                    className="p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none flex-1 resize-none"
                                />
                            </div>

                            <button
                                type="submit" disabled={submitting}
                                className="w-full! bg-gradient-to-r! from-slate-800! to-slate-900! text-white! font-semibold! py-5! rounded-[1.5rem]! shadow-xl! hover:shadow-2xl! transform! active:scale-95! transition-all! disabled:opacity-50!"
                            >
                                {submitting ? 'Submitting Grade...' : 'Publish Grade'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}

export default SubmissionTable
