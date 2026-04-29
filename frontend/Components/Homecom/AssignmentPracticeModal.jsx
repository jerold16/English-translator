'use client'
import React, { useState, useRef, useEffect } from 'react'
import { submitAssignmentAPI } from '../../AxiosCalls/apiCalls'
import { toast } from 'react-toastify'

const AssignmentPracticeModal = ({ isOpen, onClose, assignment, onSubmitted }) => {
    const [isRecording, setIsRecording] = useState(false)
    const [audioBlob, setAudioBlob] = useState(null)
    const [audioUrl, setAudioUrl] = useState(null)
    const [submitting, setSubmitting] = useState(false)
    const [timeLeft, setTimeLeft] = useState(0)

    const mediaRecorderRef = useRef(null)
    const chunksRef = useRef([])
    const timerRef = useRef(null)

    useEffect(() => {
        if (!isOpen) {
            stopRecording()
            setAudioBlob(null)
            setAudioUrl(null)
            setTimeLeft(0)
        }
    }, [isOpen])

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
            
            // Determine best supported mime type
            const mimeType = ['audio/webm', 'audio/ogg', 'audio/mp4', 'audio/wav', '']
                .find(type => type === '' || MediaRecorder.isTypeSupported(type));

            mediaRecorderRef.current = new MediaRecorder(stream, mimeType ? { mimeType } : {});
            chunksRef.current = []

            mediaRecorderRef.current.ondataavailable = (e) => {
                if (e.data.size > 0) chunksRef.current.push(e.data)
            }

            mediaRecorderRef.current.onerror = (event) => {
                console.error("MediaRecorder error:", event.error);
                toast.error("Recording error occurred");
                stopRecording();
            }

            mediaRecorderRef.current.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: mediaRecorderRef.current.mimeType || 'audio/webm' })
                setAudioBlob(blob)
                setAudioUrl(URL.createObjectURL(blob))
            }

            mediaRecorderRef.current.start(200) // Collect data every 200ms
            setIsRecording(true)
            setTimeLeft(0)
            timerRef.current = setInterval(() => {
                setTimeLeft(prev => prev + 1)
            }, 1000)
        } catch (err) {
            console.error("Recording start error:", err);
            toast.error("Microphone access denied or recording failed");
        }
    }

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop()
            mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop())
            setIsRecording(false)
            clearInterval(timerRef.current)
        }
    }

    const handleSubmit = async () => {
        if (!audioBlob) return toast.error("Please record your audio first")

        setSubmitting(true)
        try {
            const formData = new FormData()
            formData.append('audio', audioBlob, 'assignment_recording.webm')
            formData.append('assignmentId', assignment._id)

            const res = await submitAssignmentAPI(formData)
            toast.success("Assignment submitted successfully!")
            onSubmitted()
            onClose()
        } catch (err) {
            toast.error("Failed to submit assignment")
        } finally {
            setSubmitting(false)
        }
    }

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4 transition-all duration-300">
            <div className="bg-white/95 backdrop-blur-2xl border border-white p-8 md:p-12 rounded-[3rem] shadow-2xl w-full max-w-2xl relative overflow-hidden animate-in zoom-in-95 duration-300">

                {/* Decorative Background Elements */}
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-pink-500/5 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>

                <button
                    onClick={onClose}
                    className="absolute top-8 right-8 text-slate-400 hover:text-slate-800 p-2 hover:bg-slate-100 rounded-full transition-all active:scale-90"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>

                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-2 h-10 bg-gradient-to-b from-pink-500 to-blue-600 rounded-full"></div>
                        <div>
                            <h3 className="text-2xl font-semibold text-slate-800 leading-tight">Practice Task</h3>
                            <p className="text-slate-400 text-xs font-semibold uppercase tracking-widest">{assignment?.title}</p>
                        </div>
                    </div>

                    <div className="bg-slate-50/80 p-8 rounded-[2rem] border border-slate-100 mb-10 shadow-inner">
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">Instructions</p>
                        <p className="text-lg font-bold text-slate-700 mb-8 leading-relaxed">"{assignment?.task}"</p>

                        <div className="p-6 bg-white rounded-2xl border border-blue-100 shadow-sm">
                            <p className="text-[10px] font-semibold text-blue-500 uppercase tracking-widest mb-2">Sentence to record</p>
                            <p className="text-xl md:text-2xl font-semibold text-slate-800 italic">"{assignment?.sentence}"</p>
                        </div>
                    </div>

                    <div className="flex flex-col items-center gap-8">
                        {!audioUrl ? (
                            <div className="flex flex-col items-center gap-4">
                                <button
                                    onClick={isRecording ? stopRecording : startRecording}
                                    className={`w-20 h-20 rounded-full! flex items-center justify-center transition-all shadow-xl active:scale-90 ${isRecording
                                        ? 'bg-red-500 animate-pulse ring-8 ring-red-100'
                                        : 'bg-gradient-to-r from-pink-500 to-blue-600 hover:shadow-pink-500/30'
                                        }`}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill={isRecording ? "white" : "none"} stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" x2="12" y1="19" y2="22" /></svg>
                                </button>
                                <p className={`text-xs font-semibold uppercase tracking-widest ${isRecording ? 'text-red-500' : 'text-slate-400'}`}>
                                    {isRecording ? `Recording... ${timeLeft}s (Click to Stop)` : 'Click to Record'}
                                </p>
                            </div>
                        ) : (
                            <div className="w-full flex flex-col items-center gap-6">
                                <div className="w-full bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
                                    <audio src={audioUrl} controls className="flex-1 h-10" />
                                    <button
                                        onClick={() => { setAudioUrl(null); setAudioBlob(null); }}
                                        className="text-red-500 hover:bg-red-50 p-2 rounded-xl transition-all"
                                        title="Delete and Re-record"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                                    </button>
                                </div>
                                <button
                                    onClick={handleSubmit}
                                    disabled={submitting}
                                    className="w-full! bg-gradient-to-r! from-slate-800! to-slate-900! text-white! font-semibold! py-5! rounded-[1.5rem]! shadow-xl! hover:shadow-2xl! transform! active:scale-95! transition-all! disabled:opacity-50!"
                                >
                                    {submitting ? 'Sending to Teacher...' : 'Submit Recording'}
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AssignmentPracticeModal
