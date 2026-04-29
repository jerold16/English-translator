'use client'
import React, { useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'
import { getAssignmentSubmissions } from '@/Redux/dataSlice'
import { setActivePage } from '@/Redux/utilSlice'
import SubmissionTable from '../Tables/SubmissionTable'

const SubmissionReviewPage = () => {
    const { id } = useParams()
    const navigate = useRouter()
    const dispatch = useDispatch()
    const { submissions: dataObj, loading } = useSelector((state) => state.data)

    // Submissions and assignment details are now fetched together
    const assignment = dataObj?.assignment
    const submissions = dataObj?.submissions

    useEffect(() => {
        dispatch(setActivePage('asgn'))
        if (id) {
            dispatch(getAssignmentSubmissions(id))
        }
    }, [id, dispatch])

    const isSubmissionsEmpty = submissions && submissions.length === 0;

    if (loading === 'submissions') {
        return (
            <div className="p-12 text-center text-slate-500 font-bold animate-pulse">
                Loading submission data...
            </div>
        )
    }

    if (isSubmissionsEmpty)
        return (
            <div className="p-12 text-center text-slate-400 font-medium">
                No submissions recorded yet for this assignment.
                <button onClick={() => navigate.back()} className="block mx-auto mt-4 text-blue-500 hover:underline">Go back</button>
            </div>
        )

    return (
        <div className="p-6">
            <div className='mb-10 flex items-center justify-between'>
                <div className="flex items-center gap-6">
                    <button
                        onClick={() => navigate.back()}
                        className="p-3 bg-white hover:bg-slate-100 rounded-2xl! shadow-sm border border-slate-100 transition-all active:scale-95 text-slate-600"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                    </button>
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-pink-500">Submission Review</span>
                            <span className="w-1 h-1 bg-slate-300 rounded-full! "></span>
                            <span className="text-[10px] font-bold text-slate-400 capitalize bg-slate-100 px-2.5 py-0.5 rounded-full">{assignment?.status || 'Active'}</span>
                        </div>
                        <h2 className='text-3xl! font-semibold text-slate-800'>
                            {assignment?.title || 'Loading Assignment...'}
                        </h2>
                    </div>
                </div>

                <div className="bg-white/40 backdrop-blur-md border border-white/60 p-4 rounded-3xl shadow-sm flex items-center gap-6">
                    <div className="text-center">
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1">Submissions</p>
                        <p className="text-xl font-semibold text-slate-800">{submissions?.length || 0}</p>
                    </div>
                    <div className="w-px h-8 bg-slate-200"></div>
                    <div className="text-center">
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1">Graded</p>
                        <p className="text-xl font-semibold text-green-600">{submissions?.filter(s => s.status === 'graded').length || 0}</p>
                    </div>
                </div>
            </div>

                {/* Assignment Context Card */}
                <div className="bg-gradient-to-br from-white/80 to-white/40 border border-white p-6 rounded-3xl shadow-sm mb-8">
                    <h4 className="text-xs! font-semibold uppercase tracking-widest text-slate-400 mb-2">Task Details</h4>
                    <p className="text-sm! text-slate-600 font-medium mb-4">"{assignment?.task}"</p>
                    <div className="bg-slate-50/50 p-4 rounded-2xl border border-slate-100 italic font-medium text-slate-800">
                        "{assignment?.sentence}"
                    </div>
                </div>

                <SubmissionTable
                    data={submissions}
                    loading={loading === 'submissions'}
                    onGraded={() => dispatch(getAssignmentSubmissions(id))}
                />
            </div>
        )
}

export default SubmissionReviewPage
