'use client'
import { setActivePage } from '@/Redux/utilSlice'
import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'

const Dashboard = () => {
    let dispatch = useDispatch()
    useEffect(() => {
        dispatch(setActivePage('dash'))
    }, [])
    return (
        <div className="p-4">
            <div className='mb-6 flex items-center justify-between'>
                <h2 className='text-3xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-600 bg-clip-text text-transparent drop-shadow-sm'> 
                    Dashboard 
                </h2>
            </div>
            
            <section className="bg-white/40 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_rgba(31,38,135,0.07)] rounded-3xl p-8 min-h-[50vh] flex flex-col justify-center items-center">
                <div className="text-center space-y-4">
                    <h3 className="text-4xl font-extrabold text-slate-800 tracking-tight">
                        Welcome back to <span className="bg-gradient-to-r from-[#F83965] to-[#4A8EFF] bg-clip-text text-transparent">Merida Admin</span>
                    </h3>
                    <p className="text-slate-600 max-w-lg mx-auto text-lg leading-relaxed">
                        Manage your platform seamlessly with the elegant new interface. Select an option from the sidebar to get started.
                    </p>
                </div>
            </section>
        </div>
    )
}
export default Dashboard