'use client'
import { setSignUpModal } from '@/Redux/utilSlice'
import React from 'react'
import { useDispatch } from 'react-redux'

const SignUpButton = () => {
    let dispatch = useDispatch()
    return (
        <div>
            <button onClick={() => dispatch(setSignUpModal(true))} className=' mulish bg-grd p-2 px-3 !text-sm rounded text-white ' >
                Sign Up
            </button>
        </div>
    )
}

export default SignUpButton