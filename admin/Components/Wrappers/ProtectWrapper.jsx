'use client'
import { getEmployeeDetailByToken } from '@/Redux/utilSlice'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import LoadingPage from '../page/LoadingPage'
import LoginPage from '../page/LoginPage'

const ProtectWrapper = ({ children }) => {
    const dispatch = useDispatch()
    const { empData, loading } = useSelector((state) => state.util)
    const [showPage, setShowPage] = useState(false)

    useEffect(() => {
        dispatch(getEmployeeDetailByToken()) // ✅ this should run ONCE
        setShowPage(true)
    }, [dispatch]) // include dispatch to follow best practices

    console.log("loading:", loading)
    console.log("empData:", empData)

    if (!showPage || loading === 'token') {
        return <LoadingPage />
    }

    if (!empData) {
        return <LoginPage />
    }

    return <>{children}</>
}

export default ProtectWrapper
