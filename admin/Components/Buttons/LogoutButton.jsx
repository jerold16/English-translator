'use client'
import { axiosInstance } from '@/axios/axiosInstance'
import { useRouter } from 'next/navigation'
import React from 'react'
import { toast } from 'react-toastify'
import LogoutIcon from '../Icon/LogoutIcon'

const LogoutButton = ({ mobile }) => {
    let navigate = useRouter()
    let logOut = () => {
        axiosInstance.get('/emp/logout', { withCredentials: true }).then((response) => {
            navigate.push('/')
            window.location.reload()
        }).catch((error) => {
            console.log(error);
            toast.error("Error occured")
        })
    }
    return (
        <div className=' w-full mt-4 pt-4 border-t border-slate-200/50 flex justify-center ' >
            <button onClick={() => logOut()} title={!mobile ? "Log Out" : undefined}
                className={`my-1 bg-red-50/50 hover:bg-red-500 hover:shadow-lg hover:shadow-red-500/30 text-red-500 hover:text-white ${mobile ? 'w-full' : ''} p-3 rounded-xl text-center font-bold tracking-wide transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 active:scale-95 flex justify-center`} >
                {!mobile ? 
                    <LogoutIcon />
                : 
                    "Log Out"
                }
            </button>
        </div>
    )
}

export default LogoutButton