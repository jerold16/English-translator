'use client'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActivePage } from '@/Redux/utilSlice'
import { getAdminAssignments } from '@/Redux/dataSlice'
import AssignmentTable from '../Tables/AssignmentTable'
import AssignmentCreationForm from '../Forms/AssignmentCreationForm'
import { useRouter } from 'next/navigation'
import { deleteAssignmentAPI } from '@/axios/apiCalls'
import { toast } from 'react-toastify'

const AssignmentPage = () => {
    const dispatch = useDispatch()
    const navigate = useRouter()
    const { assignments, loading } = useSelector((state) => state.data)
    const [showCreateModal, setShowCreateModal] = useState(false)
    const [editingAssignment, setEditingAssignment] = useState(null)

    useEffect(() => {
        dispatch(setActivePage('asgn'))
        dispatch(getAdminAssignments())
    }, [dispatch])

    const handleViewSubmissions = (assignment) => {
        navigate.push(`/assignment/${assignment._id}`)
    }

    const handleEdit = (assignment) => {
        setEditingAssignment(assignment)
        setShowCreateModal(true)
    }

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this assignment?")) {
            try {
                const res = await deleteAssignmentAPI(id)
                if (res.success) {
                    toast.success("Assignment deleted")
                    dispatch(getAdminAssignments())
                }
            } catch (err) {
                toast.error("Failed to delete assignment")
            }
        }
    }

    const closePortal = () => {
        setShowCreateModal(false)
        setEditingAssignment(null)
    }

    return (
        <div className="p-6">
            <div className='mb-10 flex items-center justify-between'>
                <div>
                    <h2 className='text-3xl! bg-gradient-to-r from-pink-500 to-blue-600 bg-clip-text text-transparent'>
                        Assignments Management
                    </h2>
                    <p className="text-slate-500 text-sm font-medium mt-1">Manage tasks and track student progress</p>
                </div>

                <button
                    onClick={() => setShowCreateModal(true)}
                    className={` bg-gradient-to-r from-pink-500 to-blue-600 text-white
                     px-8 py-3 rounded-2xl! shadow-lg hover:shadow-pink-500/20 active:scale-95 
                     transition-all flex items-center gap-2 `}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                    New Assignment
                </button>
            </div>

            <AssignmentTable
                data={assignments?.data}
                loading={loading === 'assignments'}
                onViewSubmissions={handleViewSubmissions}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            {/* Creation/Edit Modal */}
            {showCreateModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                    <div className="bg-white/90 backdrop-blur-2xl border border-white p-8 rounded-[2rem] shadow-2xl w-full max-w-2xl relative animate-in zoom-in-95 duration-200">
                        <button
                            onClick={closePortal}
                            className="absolute top-6 right-6 text-slate-400 hover:text-slate-800 p-2 hover:bg-slate-100 rounded-full! transition-all"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                        </button>

                        <h3 className="text-xl! text-slate-800 mb-6 flex items-center gap-2">
                            <div className="w-2 h-8 bg-pink-500 rounded-full"></div>
                            {editingAssignment ? 'Edit Assignment' : 'Create New Assignment'}
                        </h3>

                        <AssignmentCreationForm
                            initialData={editingAssignment}
                            closeForm={closePortal}
                            fetchAssignments={() => dispatch(getAdminAssignments())}
                        />
                    </div>
                </div>
            )}
        </div>
    )
}

export default AssignmentPage
