
import React from 'react'
import LoadingPage from '../page/LoadingPage'
import { useRouter } from 'next/navigation'

const EmployeeTable = ({ data, loading }) => {
    let navigate = useRouter()
    return (
        <div className='w-full'>
            <main className='min-h-[60vh] overflow-x-auto bg-white/30 backdrop-blur-md shadow-lg rounded-xl border border-white/40 p-4'>
                <table className='w-full text-left border-collapse'>
                    <thead>
                        <tr className='bg-gradient-to-r from-teal-400 to-blue-500 text-white shadow-sm'>
                            <th className='p-3 rounded-tl-lg font-semibold'>SI No</th>
                            <th className='p-3 font-semibold'>Name</th>
                            <th className='p-3 font-semibold'>Email</th>
                            <th className='p-3 font-semibold'>Type</th>
                            <th className='p-3 font-semibold'>Status</th>
                            <th className='p-3 rounded-tr-lg font-semibold'>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {!loading && data?.length > 0 && data.map((emp, index) => (
                            <tr key={index} className='border-b border-gray-200/50 hover:bg-white/50 transition-colors duration-200'>
                                <td className='p-3 text-gray-700 font-medium'> {index + 1} </td>
                                <td className='p-3 text-gray-800 font-medium'> {emp.name} </td>
                                <td className='p-3 text-gray-600'> {emp.email} </td>
                                <td className='p-3 text-blue-600 font-semibold capitalize'> {emp.empType} </td>
                                <td className='p-3'>
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${emp?.active ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                                        {emp?.active ? 'Active' : 'Blocked'}
                                    </span>
                                </td>
                                <td className='p-3'> 
                                    <button onClick={()=>navigate.push(`/employee/${emp._id}`)} 
                                        className='p-1.5 px-4 rounded-lg bg-white/50 border border-slate-200 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 transition-all text-sm font-semibold text-slate-600' >
                                        Edit 
                                    </button> 
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {
                    loading && <LoadingPage height='h-[50vh] w-full' />
                }
                {
                    !loading && (!data || data.length <= 0) && (
                        <div className='w-full flex min-h-[50vh] '>
                            <h4 className='m-auto poppins text-gray-500'> No Employees Found! </h4>
                        </div>
                    )
                }
            </main>
        </div>
    )
}

export default EmployeeTable