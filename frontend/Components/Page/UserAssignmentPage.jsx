'use client'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getUserAssignments, setActivePage } from '@/Redux/utilSlice'
import AssignmentPracticeModal from '../Homecom/AssignmentPracticeModal'

const UserAssignmentPage = () => {
    const dispatch = useDispatch()
    const { userAssignments, loading, userData } = useSelector((state) => state.util)
    const [selectedAssignment, setSelectedAssignment] = useState(null)

    useEffect(() => {
        dispatch(setActivePage('/assignment'))
        if (userData) {
            dispatch(getUserAssignments())
        }
    }, [dispatch, userData])

    if (!userData) {
        return (
            <div className="p-12 text-center">
                <h2 className="text-2xl font-semibold text-slate-800 mb-4">Please log in to view assignments</h2>
            </div>
        )
    }

    return (
        <div className="p-6 md:p-10 max-w-7xl mx-auto">
            <div className="mb-12">
                <h2 className="text-4xl font-semibold bg-gradient-to-r from-pink-500 to-blue-600 bg-clip-text text-transparent mb-2">
                    My Assignments
                </h2>
                <p className="text-slate-500 font-medium tracking-tight">Complete your tasks and track your improvement</p>
            </div>

            {loading === 'assignments' ? (
                <div className="flex justify-center p-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500"></div>
                </div>
            ) : userAssignments && userAssignments.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {userAssignments.map((asm) => (
                        <div
                            key={asm._id}
                            className="bg-white/70 backdrop-blur-xl border border-white p-8 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_50px_rgba(248,57,101,0.1)] transition-all group flex flex-col h-full relative overflow-hidden"
                        >
                            {/* Status Ribbon */}
                            <div className={`absolute top-0 right-0 px-6 py-2 rounded-bl-3xl text-[10px] font-semibold uppercase tracking-widest ${asm.submissionStatus === 'graded' ? 'bg-green-500 text-white' :
                                    asm.submissionStatus === 'submitted' ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-400'
                                }`}>
                                {asm.submissionStatus}
                            </div>

                            <div className="flex-1">
                                <h3 className="text-xl font-semibold text-slate-800 mb-2 truncate pr-12">{asm.title}</h3>
                                <p className="text-sm text-slate-500 font-medium mb-6 line-clamp-2 italic">"{asm.task}"</p>

                                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 mb-6 font-bold text-slate-700">
                                    <p className="text-[10px] uppercase text-slate-400 mb-1">Sentence</p>
                                    "{asm.sentence}"
                                </div>
                            </div>

                            <div className="mt-auto">
                                {asm.submissionStatus === 'graded' ? (
                                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 p-5 rounded-2xl mb-4">
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-xs font-semibold uppercase text-green-600">Your Grade</span>
                                            <span className="text-2xl font-semibold text-green-700">{asm.marks}<span className="text-xs">/100</span></span>
                                        </div>
                                        {asm.feedback && (
                                            <p className="text-xs text-green-600 font-medium italic">"{asm.feedback}"</p>
                                        )}
                                    </div>
                                ) : asm.submissionStatus === 'submitted' && (
                                    <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl mb-4">
                                        <p className="text-xs text-blue-600 font-bold flex items-center gap-2">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                                            Waiting for Teacher review
                                        </p>
                                    </div>
                                )}

                                <button
                                    onClick={() => setSelectedAssignment(asm)}
                                    disabled={asm.submissionStatus === 'submitted' || asm.submissionStatus === 'graded'}
                                    className={`w-full! py-4! rounded-2xl! font-semibold! shadow-lg! transition-all! transform! active:scale-95! ${asm.submissionStatus === 'pending'
                                            ? 'bg-gradient-to-r! from-pink-500! to-blue-600! text-white!'
                                            : 'bg-slate-100! text-slate-400! cursor-not-allowed!'
                                        }`}
                                >
                                    {asm.submissionStatus === 'pending' ? 'Start Practice' : 'Completed'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="p-20 text-center bg-white/40 backdrop-blur rounded-[3rem] border border-white">
                    <p className="text-slate-400 font-bold">No assignments assigned to you yet.</p>
                </div>
            )}

            <AssignmentPracticeModal
                isOpen={!!selectedAssignment}
                onClose={() => setSelectedAssignment(null)}
                assignment={selectedAssignment}
                onSubmitted={() => dispatch(getUserAssignments())}
            />
        </div>
    )
}

export default UserAssignmentPage
