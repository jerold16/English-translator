'use client'
import { useRouter } from 'next/navigation'
import React from 'react'
import { useSelector } from 'react-redux'
import LogoutButton from '../Buttons/LogoutButton'
import DashboardIcon from '../Icon/DashboardIcon'
import EmployeeIcon from '../Icon/EmployeeIcon'
import UserIcon from '../Icon/UserIcon'
import Image from 'next/image'
import mobileLogo from '../../public/Logo/meridalogo2.png'
import iconLogo from '../../public/Logo/favicon.ico'


const SideBar = ({ mobile }) => {
    let { activePage } = useSelector((state) => state.util)
    let tabs = [
        {
            label: 'Dashboard', active: 'dash', path: '/',
            icon: <DashboardIcon />
        },
        {
            label: 'Employee', active: 'emp', path: '/employee',
            icon: <EmployeeIcon />
        },
        {
            label: 'Users', active: 'usr', path: '/user',
            icon: <UserIcon />
        },
        {
            label: 'Syllabus', active: 'syllabus', path: '/syllabus',
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
        },
        {
            label: 'Assignments', active: 'asgn', path: '/assignment',
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect><path d="M9 14l2 2 4-4"></path></svg>
        },
    ];

    let navigate = useRouter()
    return (
        <div className={` h-[100vh] sticky top-0 w-full ${mobile ? '' : "p-2"}  `} >
            <main className={` bg-white/70 backdrop-blur-xl border border-white/60 
                shadow-[4px_0_24px_rgba(31,38,135,0.05)] h-full text-slate-700 
                ${mobile ? '' : "rounded-2xl w-full "} p-3 flex flex-col`} >
                <Image src={mobile ? mobileLogo : iconLogo} alt='Merida Logo'
                    height={200} width={200} className={` ${mobile ? '' : ' w-[2rem] mx-auto'} `} />
                <div className="flex-1 flex flex-col gap-2">
                    {
                        tabs?.map((obj, index) => (
                            <div key={index} title={!mobile ? obj.label : undefined}
                                onClick={() => navigate.push(`${obj.path}`)}
                                className={` 
                                    ${activePage == obj.active ? ' bg-gradient-to-r from-[#F83965] to-[#4A8EFF] text-white shadow-md font-semibold'
                                        : 'hover:bg-slate-100 hover:text-[#F83965] text-slate-600 font-medium'} 
                                        duration-300 rounded-xl my-1 cursor-pointer p-3 transition-all 
                                        ${!mobile ? 'w-12 h-12 mx-auto ' : 'w-full'}
                                        flex items-center justify-center `} >
                                <span>{!mobile ? obj.icon : obj.label}
                                </span>
                            </div>
                        ))
                    }
                </div>
                <LogoutButton mobile={mobile} />
            </main>
        </div>
    )
}

export default SideBar