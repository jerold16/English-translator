import React from 'react'
import LogInForm from '../Forms/LogInForm'

const LoginPage = () => {
    return (
        <div className='min-h-[100vh] flex bg-slate-50 relative overflow-hidden'>
            {/* Futuristic background elements */}
            <div className='absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-[#F83965]/15 rounded-full blur-[120px] animate-pulse pointer-events-none'></div>
            <div className='absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-[#159A8F]/15 rounded-full blur-[120px] animate-pulse pointer-events-none' style={{ animationDelay: '1s' }}></div>
            <div className='absolute top-[20%] right-[10%] w-[20vw] h-[20vw] bg-[#4A8EFF]/15 rounded-full blur-[100px] pointer-events-none'></div>
            
            <section className='relative z-10 p-8 rounded-[30px] shadow-[0_20px_50px_rgba(31,38,135,0.07)] bg-white/70 backdrop-blur-3xl border border-white m-auto min-h-[30vh] w-full sm:w-[60vw] md:w-[40vw] max-w-[450px] transition-all duration-300'>
                <LogInForm />
            </section>
        </div>
    )
}

export default LoginPage
