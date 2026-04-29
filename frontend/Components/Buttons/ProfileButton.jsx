import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React from 'react'
import { useSelector } from 'react-redux'
import EditImageButton from './EditImageButton'

const ProfileButton = ({ size, edit, data, cardCss}) => {
    let { userData } = useSelector((state) => state.util)
    let navigate = useRouter()
    let userProfile = data || userData
    return (
        <div className={` ${cardCss?cardCss:' mx-auto '} relative '`} >
            <button disabled={edit || data} onClick={() => {
                if (window.innerWidth >= 1024)
                    navigate.push('/profile/edit')
                else
                    navigate.push('/profile')
            }}
                className={` ${size ? size : "w-[2.5rem] h-[2.5rem]"}  mb-2 fw-medium !rounded-full bg-grd  text-white `}>
                {userProfile?.profile ?
                    <Image src={userProfile?.profile} alt={userProfile?.fullName} width={100} height={100}
                        className={` ${size ? size : "w-[2.5rem] h-[2.5rem]"} my-0 object-cover !rounded-full `} /> :
                    <p className=' mb-0 ' > {userProfile?.fullName?.slice(0, 1)} </p>
                }
            </button>
            {edit && <div className='right-0 bottom-0 translate-y-[20%] absolute' >
                <EditImageButton />
            </div>}
        </div>
    )
}

export default ProfileButton