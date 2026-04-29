'use client'
import React, { useEffect } from 'react'
import EmployeeCreationForm from '../Forms/EmployeeCreationForm'
import { useDispatch } from 'react-redux'
import { setActivePage } from '@/Redux/utilSlice'
import BackButton from '../Buttons/BackButton'

const EmployeeCrudPage = () => {
    let dispatch = useDispatch()
    useEffect(() => {
        dispatch(setActivePage('emp'))
    }, [])
    return (
        <div>
            <main className='flex justify-between items-center bg-white/40 backdrop-blur-md px-6 py-4 rounded-2xl shadow-sm border border-white/50 mb-6'>
                <h2 className='text-3xl font-extrabold bg-gradient-to-r from-[#159A8F] to-[#4A8EFF] bg-clip-text text-transparent tracking-tight m-0'> 
                    Employee Creation 
                </h2>
                <BackButton/>
            </main>
            <EmployeeCreationForm />
        </div>
    )
}

export default EmployeeCrudPage