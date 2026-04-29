'use client'

import React from 'react'
import ProtectWrapper from './ProtectWrapper'
import SideBar from '../Homecom/SideBar'
import MobileNavbar from '../Homecom/MobileNavbar'

const DashWrapper = ({ children }) => {
    return (
        <div className='min-h-[100vh] flex bg-slate-50 relative overflow-hidden'>
            {/* Futuristic background elements */}
            <div className='fixed top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-[#F83965]/15 rounded-full blur-[120px] animate-pulse pointer-events-none'></div>
            <div className='fixed bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-[#159A8F]/15 rounded-full blur-[120px] animate-pulse pointer-events-none' style={{ animationDelay: '1s' }}></div>
            <div className='fixed top-[20%] right-[10%] w-[20vw] h-[20vw] bg-[#4A8EFF]/15 rounded-full blur-[100px] pointer-events-none'></div>

            <main className=' w-full ' >
                <ProtectWrapper>
                    <main className='relative z-10 lg:flex w-full min-h-[100vh]' >
                        <div className='d-none d-lg-block  sticky top-0 ' >
                            <SideBar />
                        </div>
                        <div className="flex-1 flex flex-col">
                            <MobileNavbar />
                            <section className=' flex-1 p-4 ' >
                                {children}
                            </section>
                        </div>
                    </main>
                </ProtectWrapper>
            </main>
        </div>
    )
}

export default DashWrapper