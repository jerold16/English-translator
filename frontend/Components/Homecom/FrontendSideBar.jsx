'use client'
import { useRouter, usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import mobileIcon from '../../public/Logo/meridalogo2.png'
import websiteLogo from '../../public/Logo/favicon.ico'
import { useSelector, useDispatch } from 'react-redux'
import { getUserDataByToken, setUserData } from '@/Redux/utilSlice'
import ProfileButton from '../Buttons/ProfileButton'
import { axiosInstance } from '@/AxiosCalls/utils'
import { toast } from 'react-toastify'
import LoginButton from '../Buttons/LoginButton'
import SignUpButton from '../Buttons/SignUpButton'

// If there are logos in public, let's use a nice styled text header if not found.
const FrontendSideBar = ({ mobile }) => {
    let pathname = usePathname()
    let navigate = useRouter()

    let { userData } = useSelector((state) => state.util)
    let [showData, setShowData] = useState()
    let dispatch = useDispatch()

    useEffect(() => {
        dispatch(getUserDataByToken())
        setTimeout(() => {
            setShowData(true)
        }, 0);
    }, [])

    let logOut = () => {
        axiosInstance.get('/emp/logout').then((response) => {
            toast.success("Logged out successfully")
            dispatch(setUserData(null))
            navigate.push('/')
        }).catch((error) => {
            console.log(error);
            toast.error("Error occured")
        })
    }

    let tabs = [
        {
            label: 'Translator', active: '/', path: '/',
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 8 6 6" /><path d="m4 14 6-6 2-3" /><path d="M2 5h12" /><path d="M7 2h1" /><path d="m22 22-5-10-5 10" /><path d="M14 18h6" /></svg>
        },
        {
            label: 'Practice Syllabus', active: '/practice', path: '/practice',
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" x2="12" y1="19" y2="22" /></svg>
        },
        {
            label: 'My Assignments', active: '/assignment', path: '/assignment',
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
        }
    ]

    return (
        <div className={` h-[100vh] sticky top-0 w-full ${mobile ? '' : "p-2"}  `} >
            <main className={` bg-white/70 backdrop-blur-xl border border-white/60 
                shadow-[4px_0_24px_rgba(31,38,135,0.05)] h-full text-slate-700 
                ${mobile ? '' : "rounded-2xl w-full "} p-3 flex flex-col`} >

                <div className={`text-center my-6 font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#F83965] to-[#4A8EFF] ${mobile ? 'text-xl' : 'text-sm mb-12'}`}>
                    <Image src={mobile ? mobileIcon : websiteLogo} alt='Website Icon'
                        width={200} className={` ${mobile ? ' ' : ' w-[2rem] mx-auto '} `} height={200} />
                </div>

                <div className="flex-1 flex flex-col gap-2">
                    {
                        tabs?.map((obj, index) => {
                            const isActive = pathname === obj.path;
                            return (
                                <div key={index} title={!mobile ? obj.label : undefined}
                                    onClick={() => navigate.push(`${obj.path}`)}
                                    className={` 
                                        ${isActive ? ' bg-gradient-to-r from-[#F83965] to-[#4A8EFF] text-white shadow-md font-semibold'
                                            : 'hover:bg-slate-100 hover:text-[#F83965] text-slate-600 font-medium'} 
                                            duration-300 rounded-xl my-1 cursor-pointer p-3 transition-all 
                                            ${!mobile ? 'w-12 h-12 mx-auto ' : 'w-full'}
                                            flex items-center justify-center `} >
                                    <span>{!mobile ? obj.icon : <div className="flex items-center gap-3">{obj.icon} {obj.label}</div>}
                                    </span>
                                </div>
                            )
                        })
                    }
                </div>

                {/* Profile & Logout at Bottom */}
                <div className={`mt-auto pt-4 ${mobile ? 'border-t border-slate-200' : 'border-t-0'}`}>
                    {userData ? (
                        <div className="flex flex-col gap-2 xl:gap-3 relative z-50 items-center">
                            <ProfileButton size={!mobile ? "w-[2.5rem] h-[2.5rem]" : "w-[3rem] h-[3rem]"} cardCss="mx-auto" />
                            <div title={!mobile ? "Log out" : undefined}
                                onClick={logOut}
                                className={` hover:bg-slate-100 hover:text-[#F83965] text-slate-600 font-medium 
                                    duration-300 rounded-xl my-1 cursor-pointer p-3 transition-all 
                                    ${!mobile ? 'w-12 h-12 mx-auto ' : 'w-full'}
                                    flex items-center justify-center `} >
                                <span>{!mobile ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
                                ) : (
                                    <div className="flex items-center gap-3">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg> 
                                        Log out
                                    </div>
                                )}
                                </span>
                            </div>
                        </div>
                    ) : (
                        showData && (
                            <div className={`flex text-xs ${mobile ? 'flex-col' : 'flex-col'} items-center gap-2 mt-4`}>
                                <LoginButton />
                                <SignUpButton />
                            </div>
                        )
                    )}
                </div>

            </main>
        </div>
    )
}

export default FrontendSideBar
