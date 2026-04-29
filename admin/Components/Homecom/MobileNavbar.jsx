'use client'
import Image from 'next/image'
import React, { useState } from 'react'
import companyLogo from '@/public/Logo/meridalogo2.png'
import BurgerIcon from '../Icon/BurgerIcon'
import { Offcanvas } from 'react-bootstrap'
import SideBar from './SideBar'


const MobileNavbar = () => {
    let [showOffset, setOffSet] = useState()
    return (
        <div className=' sticky bg-white/70 backdrop-blur-md border-b border-white/50 z-50 top-0 p-2 py-3 d-lg-none shadow-[0_4px_30px_rgba(31,38,135,0.05)]' >
            <main className='  flex justify-between items-center px-2 ' >
                <Image src={companyLogo} width={120} height={100} alt='Logo' className="drop-shadow-sm" />
                <button className=' p-1 rounded-md bg-slate-100/50 hover:bg-slate-200/50 transition-colors text-[#F83965] ' onClick={() => setOffSet((prev) => !prev)} >
                    <BurgerIcon size={26} />
                </button>
            </main>
            <Offcanvas show={showOffset} onHide={()=>setOffSet(false)} >
                <SideBar mobile />
            </Offcanvas>
        </div>
    )
}

export default MobileNavbar