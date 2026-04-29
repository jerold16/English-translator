'use client'
import { getAllEmployees } from '@/Redux/dataSlice'
import { setActivePage } from '@/Redux/utilSlice'
import { useRouter } from 'next/navigation'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import EmployeeTable from '../Tables/EmployeeTable'

const EmployeeListPage = () => {
    let { allEmployee, loading } = useSelector((state) => state.data)
    let dispatch = useDispatch()
    useEffect(() => {
        dispatch(getAllEmployees())
        dispatch(setActivePage('emp'))
    }, [])
    let navigate = useRouter()
    return (
        <div className="p-4">
            <div className='mb-6 flex items-center justify-between ' >
                <h2 className='text-2xl font-bold bg-gradient-to-r from-teal-400 to-blue-600 bg-clip-text text-transparent drop-shadow-sm'> 
                    Employees Registry 
                </h2>
                <button onClick={() => navigate.push('/employee/add')} className='!text-sm p-3 rounded-xl bg-gradient-to-r from-[#159A8F] to-[#4A8EFF] hover:from-[#138a80] hover:to-[#4280E6] text-white font-bold shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-[2px] active:translate-y-0 active:scale-95' >
                    + Add New Employee
                </button>
            </div>
            <EmployeeTable data={allEmployee} loading={loading == 'allemp'} />
        </div>
    )
}

export default EmployeeListPage