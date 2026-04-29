'use client'
import React, { useState } from 'react'
import InputComponent from '../InputComponents/InputComponent'
import GoogleAuthLogin from '../Homecom/GoogleAuthLogin'
import { GoogleOAuthProvider } from '@react-oauth/google'
import GoogleButton from '../Buttons/GoogleButton'
import { useDispatch } from 'react-redux'
import { setLoginModel, setSignUpModal, setUserData } from '@/Redux/utilSlice'
import { toast } from 'react-toastify'
import { logInUserAPI } from '@/AxiosCalls/apiCalls'

const LogInForm = () => {
    let defaultObj = { email: '', password: '' }
    let [formData, setFormData] = useState(defaultObj)
    let [loading, setLoading] = useState()
    let dispatch = useDispatch()
    let handleChange = (e) => {
        let { name, value } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    let logInAuth = async (google) => {

        if (google || (formData.email && formData.password)) {
            try {
                setLoading('login')
                let obj = { ...formData, ...google, google: google }
                let responseData = await logInUserAPI(obj)
                dispatch(setUserData(responseData))
                dispatch(setLoginModel(false))
                setFormData(defaultObj)
                setLoading(false)
            } catch (error) {
                console.log(error);
                setLoading(false)
                if (error?.response?.data)
                    toast.error(error?.response?.data)
                else
                    toast.error('Error occured')
            }
        } else {
            toast.warning("Fill the required fields")
        }
    }

    return (
        <div className='mulish relative z-10 p-4'>
            <h5 className='text-center !text-4xl fw-bold text-transparent bg-clip-text bg-gradient-to-r from-[#F83965] to-[#4A8EFF] mb-2'> Welcome Back </h5>
            <p className='text-center text-slate-500 fw-medium text-md mb-6'> Don't have an account?
                <span onClick={() => {
                    dispatch(setSignUpModal(true))
                    dispatch(setLoginModel(false))
                }} className='ms-1 text-[#159A8F] hover:text-[#4A8EFF] underline cursor-pointer transition-colors duration-300'> Create One - it's free! </span> </p>

            <div className='space-y-4'>
                <InputComponent label='Email' value={formData.email} onChange={handleChange} name='email' placeholder='Enter your email' />
                <InputComponent label='Password' value={formData.password} name='password' onChange={handleChange} placeholder='••••••••' type='password' />
            </div>

            <button disabled={loading == 'login'} onClick={() => logInAuth()}
                className='w-full mt-8! py-3 rounded-xl! text-white font-bold 
                tracking-wide shadow-[0_10px_20px_-10px_rgba(248,57,101,0.6)] 
                bg-gradient-to-r from-[#F83965] via-[#FF74D8] to-[#4A8EFF] 
                bg-[length:200%_auto] hover:bg-[position:right_center] transition-all 
                duration-500 transform hover:-translate-y-1' >
                {loading == 'login' ? 'Authenticating...' : "Log In"}
            </button>

            <div className='flex items-center gap-3 my-6'>
                <div className='flex-1 border-t border-slate-200'></div>
                <span className='text-slate-400 text-sm fw-medium'>OR</span>
                <div className='flex-1 border-t border-slate-200'></div>
            </div>

            <div className='transform hover:-translate-y-1 transition-all duration-300 shadow-[0_5px_15px_-5px_rgba(0,0,0,0.1)] rounded-xl'>
                <GoogleButton callBack={logInAuth} text='Sign In with Google' />
            </div>
        </div>
    )
}

export default LogInForm