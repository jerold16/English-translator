'use client'
import { getAllUsers } from '@/Redux/dataSlice'
import { setActivePage } from '@/Redux/utilSlice'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import UserTable from '../Tables/UserTable'
import Pagination from '../Homecom/Pagination'

const UserListPage = () => {
    const { userData, loading } = useSelector((state) => state.data)
    const dispatch = useDispatch()
    const [page, setPage] = useState(1)

    useEffect(() => {
        dispatch(getAllUsers({ page }))
        dispatch(setActivePage('usr'))
    }, [page, dispatch])

    const handleNext = () => {
        if (userData?.hasNext) {
            setPage(prev => prev + 1)
        }
    }

    const handlePrev = () => {
        if (userData?.hasPrevious) {
            setPage(prev => prev - 1)
        }
    }

    return (
        <div className="p-4">
            <div className='mb-6 flex items-center justify-between'>
                <h2 className='text-2xl font-bold bg-gradient-to-r from-pink-500 to-blue-600 bg-clip-text text-transparent drop-shadow-sm'> 
                    Registered Users 
                </h2>
                
                {userData && (
                    <div className="flex items-center gap-4 bg-white/40 backdrop-blur px-4 py-2 rounded-full shadow-sm border border-white/50">
                        <span className="text-sm font-medium text-gray-600">
                            Total: {userData.count}
                        </span>
                    </div>
                )}
            </div>

            <UserTable data={userData?.data} loading={loading === 'allusers'} />

            {/* Pagination Controls */}
            <Pagination data={userData} page={page} handleNext={handleNext} handlePrev={handlePrev} />
        </div>
    )
}

export default UserListPage
