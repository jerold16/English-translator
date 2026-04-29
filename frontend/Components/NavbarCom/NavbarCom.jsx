'use client'
import React, { useEffect, useState } from 'react'
import LogoCom from './LogoCom'
import LoginButton from '../Buttons/LoginButton'
import SignUpButton from '../Buttons/SignUpButton'
import { useDispatch, useSelector } from 'react-redux'
import { getAllLocation, getUserDataByToken } from '@/Redux/utilSlice'
import LogoutButton from '../Buttons/LogoutButton'
import ProfileNav from './ProfileNav'

const NavbarCom = () => {
    let { userData, loading } = useSelector((state) => state.util)
    let [showData, setShowData] = useState()
    let dispatch = useDispatch()
    useEffect(() => {
        dispatch(getUserDataByToken())
        setTimeout(() => {
            setShowData(true)
        }, 0);
    }, [])
    return (
        <div className=' sticky top-0 ' >
            <main className=' p-3 flex justify-between items-center ' >
                <LogoCom size={150} />
                {
                    userData ? <div>
                       <ProfileNav/>
                    </div> :
                        showData && <div className=' flex items-center gap-3 ' >
                            <LoginButton />
                            <SignUpButton />
                        </div>
                }
            </main>
        </div>
    )
}

export default NavbarCom