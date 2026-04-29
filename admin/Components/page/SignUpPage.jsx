'use client'
import Image from 'next/image'
import React, { useState } from 'react'
import imgLogo from '@/public/Logo/meridalogo2.png'
import EmployeeCreationForm from '../Forms/EmployeeCreationForm'



const SignUpPage = () => {
    return (
        <div>
            <main className='min-h-[100vh] flex bg-slate-50 relative overflow-hidden'>
                {/* Futuristic background elements */}
                <div className='absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-[#F83965]/15 rounded-full blur-[120px] animate-pulse'></div>
                <div className='absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-[#159A8F]/15 rounded-full blur-[120px] animate-pulse' style={{ animationDelay: '1s' }}></div>
                <div className='absolute top-[20%] right-[10%] w-[20vw] h-[20vw] bg-[#4A8EFF]/15 rounded-full blur-[100px]'></div>

                <section className='relative z-10 p-8 rounded-[30px] shadow-[0_20px_50px_rgba(31,38,135,0.07)] bg-white/70 backdrop-blur-3xl border border-white m-auto min-h-[30vh] w-full sm:w-[60vw] md:w-[40vw] max-w-[500px] transition-all duration-300 hover:shadow-[0_20px_50px_rgba(248,57,101,0.05)] my-10' >
                    <Image alt='Logo' className='m-auto drop-shadow-md' src={imgLogo} width={200} height={200} />
                    <div className='w-[90%] mx-auto mt-6' >
                        <div className='glass-form-wrapper [&_label]:text-slate-700 [&_label]:font-semibold [&_label]:text-sm [&_input]:!border-white [&_input]:border-2 [&_input]:bg-white/50 [&_input]:text-slate-900 [&_input]:placeholder-slate-400 focus:[&_input]:!border-[#F83965]/50 focus:[&_input]:bg-white [&_input]:transition-all [&_input]:shadow-sm'>
                            <EmployeeCreationForm
                                signUp
                                buttonCss='bg-gradient-to-r from-[#F83965] to-[#FF74D8] 
                                hover:from-[#e0335b] hover:to-[#e669c2] text-white font-bold 
                                tracking-wide rounded-xl! shadow-[0_10px_20px_-10px_rgba(248,57,101,0.6)] 
                                hover:shadow-[0_15px_25px_-10px_rgba(248,57,101,0.6)] transition-all duration-300 
                                hover:-translate-y-[2px] active:translate-y-0 active:scale-95 px-8 py-2 
                                w-full flex justify-center !text-base mt-2'
                            />
                        </div>
                    </div>
                </section>
            </main>
        </div>
    )
}

export default SignUpPage