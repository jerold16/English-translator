'use client'
import { setLoginModel } from '@/Redux/utilSlice'
import React, { useEffect } from 'react'
import { Modal } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import logBanner from '@/public/image/loginCom.png'
import Image from 'next/image'
import LogInForm from '../Forms/LogInForm'
import SignUpForm from '../Forms/SignUpForm'



const LoginModel = () => {
    let { loginModal } = useSelector((state) => state.util)
    let dispatch = useDispatch()
    return (
        <div>
            <Modal show={loginModal} centered 
                contentClassName="bg-white/80 backdrop-blur-2xl border border-white/50 shadow-[0_8px_32px_0_rgba(31,38,135,0.15)] rounded-[2rem] overflow-hidden"
                onHide={() => dispatch(setLoginModel(false))}>
                <Modal.Body className='p-0 relative'>
                    <div className="absolute top-[-20%] left-[-20%] w-[300px] h-[300px] bg-[#F83965]/20 rounded-full blur-[80px] animate-pulse"></div>
                    <div className="absolute bottom-[-20%] right-[-20%] w-[300px] h-[300px] bg-[#4A8EFF]/20 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '1s' }}></div>
                    <main className='relative z-10 p-8 sm:p-12 w-full mx-auto' >
                        <section className='flex w-full' >
                            <div className='w-full' >
                                <LogInForm />
                            </div>
                        </section>
                    </main>
                </Modal.Body>
            </Modal>
        </div>
    )
}

export default LoginModel