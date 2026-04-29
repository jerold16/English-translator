'use client'
import React, { useState, useEffect } from 'react';
import { createAssignmentAPI, getAllUserAPI, updateAssignmentAPI } from '../../axios/apiCalls';
import { toast } from 'react-toastify';

const AssignmentCreationForm = ({ closeForm, fetchAssignments, initialData }) => {
    const [formData, setFormData] = useState({
        title: initialData?.title || '',
        description: initialData?.description || '',
        task: initialData?.task || '',
        sentence: initialData?.sentence || '',
        dueDate: initialData?.dueDate ? new Date(initialData.dueDate).toISOString().split('T')[0] : '',
        assignedUsers: initialData?.assignedUsers?.map(u => typeof u === 'object' ? u._id : u) || []
    });
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [fetchingUsers, setFetchingUsers] = useState(true);

    useEffect(() => {
        const loadUsers = async () => {
            try {
                const res = await getAllUserAPI(1);
                setUsers(res.data || []);
            } catch (err) {
                console.error("Failed to load users", err);
            } finally {
                setFetchingUsers(false);
            }
        };
        loadUsers();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleUserToggle = (userId) => {
        setFormData(prev => {
            const isAssigned = prev.assignedUsers.includes(userId);
            if (isAssigned) {
                return { ...prev, assignedUsers: prev.assignedUsers.filter(id => id !== userId) };
            } else {
                return { ...prev, assignedUsers: [...prev.assignedUsers, userId] };
            }
        });
    };

    const handleSelectAll = () => {
        if (formData.assignedUsers.length === users.length) {
            setFormData({ ...formData, assignedUsers: [] });
        } else {
            setFormData({ ...formData, assignedUsers: users.map(u => u._id) });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.assignedUsers.length === 0) return toast.error("Please assign at least one user");

        setLoading(true);
        try {
            if (initialData?._id) {
                await updateAssignmentAPI(initialData._id, formData);
                toast.success("Assignment updated!");
            } else {
                await createAssignmentAPI(formData);
                toast.success("Assignment created!");
            }
            fetchAssignments();
            closeForm();
        } catch (err) {
            toast.error(initialData?._id ? "Error updating assignment" : "Error creating assignment");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-h-[75vh] overflow-y-auto p-2 scrollbar-hide">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col">
                    <label className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">Assignment Title</label>
                    <input
                        name="title" required value={formData.title} onChange={handleChange}
                        className="p-3 bg-white/50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none"
                    />
                </div>
                <div className="flex flex-col">
                    <label className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">Due Date</label>
                    <input
                        name="dueDate" type="date" value={formData.dueDate} onChange={handleChange}
                        className="p-3 bg-white/50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none"
                    />
                </div>
            </div>

            <div className="flex flex-col">
                <label className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">Task Instruction</label>
                <input
                    name="task" required value={formData.task} onChange={handleChange}
                    placeholder="e.g. Read the following sentence clearly"
                    className="p-3 bg-white/50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none"
                />
            </div>

            <div className="flex flex-col">
                <label className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">Practice Sentence</label>
                <textarea
                    name="sentence" required value={formData.sentence} onChange={handleChange}
                    className="p-3 bg-white/50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none min-h-[80px]"
                />
            </div>

            <div className="flex flex-col bg-white/40 p-4 rounded-2xl border border-white/60">
                <div className="flex justify-between items-center mb-4">
                    <label className="text-xs font-semibold uppercase tracking-widest text-slate-600">Assign Users ({formData.assignedUsers.length})</label>
                    <button type="button" onClick={handleSelectAll} className="text-[10px] font-bold text-pink-600 hover:underline">
                        {formData.assignedUsers.length === users.length ? 'Deselect All' : 'Select All'}
                    </button>
                </div>

                {fetchingUsers ? (
                    <p className="text-xs text-center text-slate-500 py-4 italic">Loading users list...</p>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-[150px] overflow-y-auto pr-2">
                        {users.map(user => (
                            <div
                                key={user._id}
                                onClick={() => handleUserToggle(user._id)}
                                className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center gap-2 ${formData.assignedUsers.includes(user._id)
                                    ? 'bg-gradient-to-r from-pink-500 to-blue-600 text-white border-transparent shadow-sm'
                                    : 'bg-white/60 text-slate-700 border-slate-100 hover:border-pink-300'
                                    }`}
                            >
                                <div className={`w-3 h-3 rounded-full border ${formData.assignedUsers.includes(user._id) ? 'bg-white border-white' : 'bg-white/50 border-slate-300'}`}></div>
                                <span className="text-[10px] font-bold truncate">{user.fullName || user.email}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <button
                type="submit" disabled={loading}
                className="w-full! bg-gradient-to-r! from-pink-500! to-blue-600! text-white! font-semibold! py-4! rounded-2xl! shadow-lg! transform! active:scale-95! transition-all! disabled:opacity-50!"
            >
                {loading ? (initialData?._id ? 'Updating...' : 'Creating...') : (initialData?._id ? 'Update Assignment' : 'Finalize & Send Assignment')}
            </button>
        </form>
    );
};

export default AssignmentCreationForm;
