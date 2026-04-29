'use client'
import Image from 'next/image'
import React, { useState } from 'react'
import imgLogo from '@/public/Logo/meridalogo2.png'
import InputComponent from '../Inputcomponent/InputComponent'
import ForgotPasswordButton from '../Buttons/ForgotPasswordButton'
import { toast } from 'react-toastify'
import { axiosInstance } from '@/axios/axiosInstance'
import { useDispatch } from 'react-redux'
import { setEmpData } from '@/Redux/utilSlice'
import { useRouter } from 'next/navigation'


const LoginPage = () => {
    let [loading, setLoading] = useState()
    let dispatch = useDispatch()
    let [formData, setFormData] = useState({
        userName: '',
        password: ''
    })
    let handleChange = (e) => {
        let { name, value } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }
    let logInSubmit = async () => {
        if (formData.password && formData.userName) {
            setLoading(true)
            await axiosInstance.post(`/emp/signin`, formData, { withCredentials: true }).then((response) => {
                console.log("Welcome back");
                toast.success('Welcome back')
                navigate.push('/')
                dispatch(setEmpData(response.data))
            }).catch((error) => {
                console.log(error);
                if (error?.response?.data)
                    toast.error(error.response.data)
                else
                    toast.error('Error occured')
            })
            setLoading(false)
        } else {
            toast.warning("Fill all the fields")
        }
    }

    let navigate = useRouter()
    return (
        <div>
            <main className='min-h-[100vh] flex  relative overflow-hidden'>
                {/* Futuristic background elements */}
                <div className='absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-[#F83965]/15 rounded-full blur-[120px] animate-pulse'></div>
                <div className='absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-[#159A8F]/15 rounded-full blur-[120px] animate-pulse' style={{ animationDelay: '1s' }}></div>
                <div className='absolute top-[20%] right-[10%] w-[20vw] h-[20vw] bg-[#4A8EFF]/15 rounded-full blur-[100px]'></div>

                <section className='relative z-10 p-8 rounded-[30px] shadow-[0_20px_50px_rgba(31,38,135,0.07)] bg-white/70 backdrop-blur-3xl border border-white m-auto min-h-[30vh] w-full sm:w-[60vw] md:w-[40vw] max-w-[450px] transition-all duration-300 hover:shadow-[0_20px_50px_rgba(248,57,101,0.05)]' >
                    <Image alt='Logo' className='m-auto drop-shadow-md' src={imgLogo} width={200} height={200} />
                    <div className='w-[90%] mx-auto mt-6' >
                        <div className='mb-4'>
                            <label className='text-slate-700 font-semibold text-sm mb-1 block'>Email</label>
                            <InputComponent inputCss='!border-white border-2 bg-white/50 text-slate-900 placeholder-slate-400 focus:!border-[#F83965]/50 focus:bg-white transition-all shadow-sm' onSubmit={logInSubmit} label='Enter your email' name='userName' value={formData.userName} onChange={handleChange} type='text' />
                        </div>
                        <div className='mb-4'>
                            <label className='text-slate-700 font-semibold text-sm mb-1 block'>Password</label>
                            <InputComponent inputCss='!border-white border-2 bg-white/50 text-slate-900 placeholder-slate-400 focus:!border-[#F83965]/50 focus:bg-white transition-all shadow-sm' onSubmit={logInSubmit} label='Enter your password' name='password' value={formData.password} onChange={handleChange} type='password' />
                        </div>
                        <div className='flex justify-between items-center mt-2 mb-6' >
                            <div className='[&>button]:text-slate-500 hover:[&>button]:text-[#F83965] [&>button]:transition-colors [&>button]:font-medium'>
                                <ForgotPasswordButton />
                            </div>
                            <button onClick={() => navigate.push(`/signup`)}
                                className='font-semibold !text-sm text-slate-500 hover:text-[#4A8EFF] transition-colors' >
                                Sign Up
                            </button>
                        </div>
                        <button disabled={loading} onClick={() => logInSubmit()} className='cursor-pointer mx-auto p-3 !text-sm bg-gradient-to-r from-[#F83965] to-[#FF74D8] hover:from-[#e0335b] hover:to-[#e669c2] text-white rounded-xl!
                         font-bold tracking-wide flex justify-center w-full shadow-[0_10px_20px_-10px_rgba(248,57,101,0.6)] transition-all duration-300 transform hover:-translate-y-[2px] hover:shadow-[0_15px_25px_-10px_rgba(248,57,101,0.6)] active:translate-y-0 active:scale-95' >
                            {loading ? 'Loading..' : "Log In"}
                        </button>
                    </div>
                </section>
            </main>

        </div>
    )
}

export default LoginPage