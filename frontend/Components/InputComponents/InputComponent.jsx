'use client'
import { axiosInstance } from '@/AxiosCalls/utils'
import PasswordHideIcon from '@/Icons/PasswordHideIcon'
import PasswordShowIcon from '@/Icons/PasswordShowIcon'
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import LocationInputCom from './LocationInputCom'

const InputComponent = ({ label, type, info, value, name, onChange, placeholder, position }) => {

    let [showPassword, setShowPassword] = useState()
    let inputAttribute = {
        name,
        type: showPassword ? 'text' : type,
        value: (type == 'image' || type == 'file') ? null : value || '',
        onChange: (e) => {
            onChange(e)
        },
        placeholder,
        className: ` outline-none p-2 w-full ${type == 'password' ? '' : "bg-[#159A8F0D]"} rounded `
    }
    return (
        <div className='mulish ' >
            <label htmlFor="" className=' fw-medium text-black !text-sm my-2 ' >{label}  </label>
            {type == 'location' ?
                <div className=' bg-[#159A8F0D] rounded p-2 ' >
                    <LocationInputCom position={position} name={name}
                        placeholder={placeholder} value={value} onChange={onChange} />
                </div> :
                type == 'password' ?
                    <div className=' flex bg-[#159A8F0D] rounded pe-2   ' >
                        <input {...inputAttribute} />
                        <button onClick={() => setShowPassword((prev) => !prev)} >
                            {showPassword ? <PasswordShowIcon /> : <PasswordHideIcon />}
                        </button>
                    </div> :
                    <input {...inputAttribute} />
            }
            <p className=' text-grey mb-0 !text-xs ' > {info} </p>
        </div>
    )
}

export default InputComponent