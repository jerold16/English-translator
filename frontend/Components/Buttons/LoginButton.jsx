'use client'
import { setLoginModel } from '@/Redux/utilSlice'
import React from 'react'
import { useDispatch } from 'react-redux'

const LoginButton = () => {
    let dispatch = useDispatch()
    return (
        <div>
            <button onClick={() => dispatch(setLoginModel(true))}
                className='mulish border-slate-200 bg-white p-2 px-3 !border-[1.4px] rounded !text-sm ' >
                Login
            </button>
        </div>
    )
}

export default LoginButton