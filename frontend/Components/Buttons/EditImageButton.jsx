'use client'
import { updateUserDataAPI } from '@/AxiosCalls/apiCalls'
import EditIcon from '@/Icons/EditIcon'
import { setUserData } from '@/Redux/utilSlice'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'

const EditImageButton = () => {
    let { userData } = useSelector((state) => state.util)
    let dispatch = useDispatch()
    let changeImage = async (file) => {
        try {
            if (file.size > 2 * 1024 * 1024) {
                toast.warning("Upload the image less than 2 MB")
                return
            }
            let formData = new FormData()
            formData.append('profile', file)
            let responseData = await updateUserDataAPI(formData, userData?._id)
            dispatch(setUserData(responseData))

        } catch (error) {
            console.log(error);
            toast.error("Error occured")
        }
    }
    return (
        <div>
            <input type="file" accept='image/*' className=' hidden ' id='profileImage'
                onChange={(e) => changeImage(e.target.files[0])} />
            <label htmlFor="profileImage" className='  w-[2rem] h-[2rem] bg-teal text-white 
            cursor-pointer !flex items-center justify-center !rounded-full ' >
                <EditIcon size={19} />
            </label>
        </div >
    )
}

export default EditImageButton