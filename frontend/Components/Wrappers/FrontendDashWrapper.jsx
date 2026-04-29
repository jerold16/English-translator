'use client'
import React, { useState } from 'react'
import FrontendSideBar from '../Homecom/FrontendSideBar'
import NavbarCom from '../NavbarCom/NavbarCom'

const FrontendDashWrapper = ({ children }) => {
    // We add a mobile menu toggle if needed later, but matching admin structure initially
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    return (
        <div className='bg-[#f8fafc] min-h-[100vh]'>
            {/* Mobile Nav Top */}
            <div className='lg:hidden sticky top-0 z-50 bg-white/70 backdrop-blur-md border-b border-white/60 p-4 shadow-sm flex justify-between items-center'>
                <h1 className='text-[#F83965] font-extrabold text-xl'>MERIDA</h1>
                <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-600 p-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                        viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                        strokeLinecap="round" strokeLinejoin="round">
                        <line x1="3" y1="12" x2="21" y2="12"></line>
                        <line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                </button>
            </div>

            {/* Mobile Offcanvas / Dropdown (Simple implementation) */}
            {mobileMenuOpen && (
                <div className='lg:hidden fixed inset-0 z-40 bg-black/20 backdrop-blur-sm' onClick={() => setMobileMenuOpen(false)}>
                    <div className=' h-full bg-white shadow-2xl' onClick={e => e.stopPropagation()}>
                        <FrontendSideBar mobile={true} />
                    </div>
                </div>
            )}

            {/* Desktop Layout */}
            <main className='relative z-10 lg:flex w-full min-h-[100vh]' >
                <div className='hidden lg:block sticky top-0 ' >
                    <FrontendSideBar />
                </div>

                <div className='flex-1 py-0 relative'>
                    {/* <NavbarCom /> */}
                    <div className=" ">
                        {children}
                    </div>
                </div>
            </main>
        </div>
    )
}

export default FrontendDashWrapper
