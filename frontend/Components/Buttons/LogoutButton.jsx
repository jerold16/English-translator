'use client'
import { axiosInstance } from '@/AxiosCalls/utils'
import { setUserData } from '@/Redux/utilSlice'
import React from 'react'
import { useDispatch } from 'react-redux'
import { toast } from 'react-toastify'

const LogoutButton = () => {
    let dispatch = useDispatch()
    let logOut = () => {
        axiosInstance.get('/emp/logout').then((response) => {
            toast.success("Logged out successfully")
            dispatch(setUserData(null))
        }).catch((error) => {
            console.log(error);
            toast.error("Error occured")
        })
    }
    return (
        <div>
            <button onClick={() => logOut()} >
                Log out
            </button>
        </div>
    )
}

export default LogoutButton