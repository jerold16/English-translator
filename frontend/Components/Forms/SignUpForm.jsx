'use client'
import React, { useEffect, useState } from 'react'
import InputComponent from '../InputComponents/InputComponent'
import { useDispatch, useSelector } from 'react-redux'
import { setLoginModel, setSignUpModal, setUserData } from '@/Redux/utilSlice'
import { toast } from 'react-toastify'
import VerificationForm from './VerificationForm'
import { createUserDataAPI, getUserOtpAPI } from '@/AxiosCalls/apiCalls'

const SignUpForm = () => {
  let defaultObj = {
    fullName: '', email: '', password: '', confirmPassword: '', receivedOtp: ''
  }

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
  let inputFields = [
    { label: 'Full Name', placeholder: 'Enter here...', name: 'fullName', inputCss: '', require: true },
    {
      label: 'Email Address', placeholder: 'Enter here...',
      info: 'We’ll use your email address to send you update &  verify your account ', name: 'email', inputCss: '', require: true
    },
    { label: 'Password', placeholder: '*******', info: 'At Least 8 Characters are required', name: 'password', inputCss: '', require: true, type: 'password' },
    { label: 'Confirm Password', placeholder: '*******', name: 'confirmPassword', inputCss: '', require: true, type: 'password' },
    // {
    //   label: 'Location', placeholder: 'Enter location....', name: 'location', type: 'location',
    //   info: 'We will use your location to show events near you', inputCss: '', require: true
    // },
  ]
  let validate = () => {
    let count = 0

    inputFields?.forEach((obj) => {
      if (obj.require && formData[obj.name] == '')
        count++
    })
    if (count > 0) {
      toast.warning("Fill all the fields")
      return false
    } else if (formData.password.length < 8) {
      toast.warning("Password is not strong enough")
      return false
    } else if (formData.password != formData.confirmPassword) {
      toast.warning("Confirm Password is not matching")
      return false
    }
    // else if (!locationList?.some((obj) => obj.city.toLowerCase() === formData.location.toLowerCase())) {
    //   toast.warning("Choose city among list")
    //   return false
    // }
    return true
  }
  let submitForm = async () => {
    if (validate()) {
      try {
        setLoading('submit')
        let getOtp = await getUserOtpAPI(formData.email)
        setFormData((prev) => ({
          ...prev,
          receivedOtp: getOtp.otp
        }))
        toast.success("Otp has been sended to the mail")
        setLoading(false)
      } catch (error) {
        console.log(error);
        setLoading(false)
        if (error?.response?.data?.message)
          toast.error(error?.response.data?.message)
        else
          toast.error("Error occured")
      }
    }
  }
  let signUpUser = async () => {
    try {
      setLoading('submit')
      let responseData = await createUserDataAPI(formData)
      dispatch(setUserData(responseData))
      dispatch(setSignUpModal(false))
      setLoading(false)
    } catch (error) {
      console.log(error);
      setLoading(false)
      if (error?.response?.data)
        toast.error(error?.response?.data)
      else
        toast.error("Error occured")
    }

  }

  return (
    <div className='relative z-10 p-4'>
      {!formData?.receivedOtp ? <main>
        <h5 className='mulish text-center !text-3xl fw-bold text-transparent
         bg-clip-text bg-gradient-to-r from-[#F83965] to-[#4A8EFF] mb-6' >
          Finish Signing Up
        </h5>
        <div className='max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar'>
          {inputFields.map((input, index) => (
            <div className='my-3' key={index} >
              <InputComponent label={input.label} name={input.name} value={formData[input.name]} type={input.type}
                onChange={handleChange} placeholder={input.placeholder} info={input.info} />
            </div>
          ))}
        </div>
        <button onClick={() => submitForm()} disabled={loading == 'submit'}
          className='w-full mt-6! mb-4! py-3 rounded-xl! text-white font-bold 
          tracking-wide shadow-[0_10px_20px_-10px_rgba(248,57,101,0.6)] 
          bg-gradient-to-r from-[#F83965] via-[#FF74D8] to-[#4A8EFF] 
          bg-[length:200%_auto] hover:bg-[position:right_center] transition-all 
          duration-500 transform hover:-translate-y-1' >
          {loading == 'submit' ? 'Processing...' : "Sign Up"}
        </button>
      </main>
        :
        // For the OTP
        <main>
          <div className='text-center mb-6' >
            <h5 className='mulish text-center !text-2xl fw-bold text-transparent
             bg-clip-text bg-gradient-to-r from-[#F83965] to-[#4A8EFF] mb-2'>
              Verify Authentication Code </h5>
            <p className='text-slate-500 !text-sm fw-medium' >Enter the 6 Digit Code Sent To Your Email </p>
          </div>
          <VerificationForm loading={loading == 'submit'} receviedOtp={formData.receivedOtp}
            setFormData={setFormData} callBack={signUpUser} />
        </main>}
      {/* Extra content */}
      <div className='mt-4 pt-4 border-t border-slate-200/50'>
        <p className='text-slate-500 text-center mb-2 !text-sm fw-medium' > Already a member?
          <span onClick={() => {
            dispatch(setLoginModel(true))
            dispatch(setSignUpModal(false))
          }} className='ms-1 text-[#159A8F] hover:text-[#4A8EFF] cursor-pointer underline transition-colors duration-300' > Log In </span> </p>

        <p className='text-slate-400 !text-xs text-center' > By signing up , you agree
          to <button className='hover:text-[#159A8F] underline transition-colors' > Terms of service , </button>
          <button className='hover:text-[#159A8F] underline transition-colors' > Privacy Policy</button>
          and <button className='hover:text-[#159A8F] underline transition-colors' >
            Cookie Policy</button>
        </p>
      </div>
    </div>
  )
}

export default SignUpForm