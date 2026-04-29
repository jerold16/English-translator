'use client'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import LoadingPage from '../Page/LoadingPage'
import LoginPage from '../Page/LoginPage'
import { getUserDataByToken } from '../../Redux/utilSlice'

const ProtectWrapper = ({ children }) => {
    const dispatch = useDispatch()
    const { userData, loading } = useSelector((state) => state.util)
    const [showPage, setShowPage] = useState(false)

    useEffect(() => {
        dispatch(getUserDataByToken()) // ✅ this should run ONCE
        setShowPage(true)
    }, []) // include dispatch to follow best practices

    console.log("loading:", loading)
    console.log("userData:", userData)

    if (!showPage || loading === 'user') {
        return <LoadingPage />
    }

    if (!userData) {
        return <LoginPage />
    }

    return <>{children}</>
}

export default ProtectWrapper
