'use client'
import React, { useState } from 'react'
import { Modal } from 'react-bootstrap'
import InputComponent from '../Inputcomponent/InputComponent'
import { toast } from 'react-toastify'
import { getOTPforForgot, updateEmployeeDataAPI } from '@/axios/apiCalls'

const ForgotPasswordButton = () => {
    let [showModal, setShowModal] = useState()
    let [loading, setLoading] = useState()
    let defaultObj = {
        email: '',
        receviedOtp: '',
        password: '',
        confirmPassword: '',
        otp: ''
    }
    let [formData, setFormData] = useState(defaultObj)
    let handleChange = (e) => {
        let { name, value } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }
    let inputFields = [
        { label: 'Enter the mail', name: 'email', show: !formData.receviedOtp },
        { label: 'Enter the OTP', name: 'otp', show: formData.receviedOtp },
        { label: 'Password', name: 'password', show: formData.receviedOtp },
        { label: 'Confirm Password', name: 'confirmPassword', show: formData.receviedOtp },
    ]
    let changePassword = async () => {
        try {
            if (formData.receviedOtp != formData.otp)
                toast.warning("Enter the Valid OTP")
            else if (formData.password != formData.confirmPassword)
                toast.warning("Password mismatched")
            else {
                setLoading('submit')
                await updateEmployeeDataAPI(formData)
                setLoading(false)
                setFormData(defaultObj)
                setShowModal(false)
                toast.success("Password has been changed")
            }
        } catch (error) {
            console.log(error);
            toast.error('Error occured')
        }
    }
    let getOtp = async () => {
        try {
            setLoading('otp')
            let responseData = await getOTPforForgot(formData.email, 'emp')
            setFormData((prev) => ({
                ...prev,
                receviedOtp: responseData.otp
            }))
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.log(error);
            if (error?.response?.data.message)
                toast.error(error.response.data.message)
            else
                toast.error("Error occured")
        }
    }
    return (
        <div>
            <section className=' flex justify-end ' >
                <button onClick={() => setShowModal(true)} className=' !text-sm underline text-blue-700 ' >
                    Forgot Password ?
                </button>
            </section>
            <Modal className='  ' show={showModal} onHide={() => setShowModal(false)} centered >
                <Modal.Header closeButton >
                    Forgot Password
                </Modal.Header>
                <Modal.Body>
                    <main>
                        {inputFields?.filter((obj) => obj.show).map((input, index) => (
                            <div key={index} >
                                <InputComponent label={input.label} name={input.name}
                                    value={formData[input.name]} onChange={handleChange} />
                            </div>
                        ))}
                    </main>
                    {
                        formData.receviedOtp ? <button onClick={() => changePassword()} disabled={loading == 'submit'} className=' bg-pink p-2 px-3 mx-auto flex rounded text-white !text-sm ' >
                            {loading == 'submit' ? 'Loading...' : 'Submit'}
                        </button> : <button disabled={loading == 'otp'} onClick={() => getOtp()}
                            className=' bg-pink p-2 px-3 mx-auto flex rounded text-white !text-sm ' >
                            {loading == 'otp' ? 'Loading..' : 'Get Otp'}
                        </button>
                    }
                </Modal.Body>
            </Modal>
        </div>
    )
}

export default ForgotPasswordButton