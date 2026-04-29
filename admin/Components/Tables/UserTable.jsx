import React from 'react'
import LoadingPage from '../page/LoadingPage'

const UserTable = ({ data, loading }) => {
    return (
        <div className='w-full'>
            <main className='min-h-[60vh] overflow-x-auto bg-white/30 backdrop-blur-md shadow-lg rounded-xl border border-white/40 p-4'>
                <table className='w-full text-left border-collapse'>
                    <thead>
                        <tr className='bg-gradient-to-r from-blue-500 to-teal-400 text-white shadow-sm'>
                            <th className='p-3 text-center rounded-tl-lg font-semibold'>SI No</th>
                            <th className='p-3 text-center font-semibold'>Name</th>
                            <th className='p-3 text-center font-semibold'>Email</th>
                            <th className='p-3 text-center rounded-tr-lg font-semibold'>Created At</th>
                        </tr>
                    </thead>
                    <tbody>
                        {!loading && data?.length > 0 && data.map((user, index) => (
                            <tr key={index} className='border-b border-gray-200/50 hover:bg-white/50 transition-colors duration-200'>
                                <td className='p-3 text-center text-gray-700'> {index + 1} </td>
                                <td className='p-3 text-center text-gray-800 font-medium'> {user.fullName} </td>
                                <td className='p-3 text-center text-gray-600'> {user.email} </td>
                                <td className='p-3 text-center text-gray-500'> {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'} </td>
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
                            <h4 className='m-auto poppins text-gray-500'> No Users found! </h4>
                        </div>
                    )
                }
            </main>
        </div>
    )
}

export default UserTable
