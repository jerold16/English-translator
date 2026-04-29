'use client'
import { getAllLocation, setLocationList } from '@/Redux/utilSlice'
import React, { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

const LocationInputCom = ({ name, value, placeholder, position, onChange, }) => {
    let { locationList } = useSelector((state) => state.util)
    let locationRef = useRef()
    let [tempList, setTempList] = useState()
    let [showLocation, setShowLocation] = useState()
    let dispatch = useDispatch()
    useEffect(() => {
        dispatch(getAllLocation())
    }, [])
    useEffect(() => {
        setTempList(locationList)
    }, [])
    let sortLocation = (word) => {
        word = word?.toLowerCase()
        let filteredValue = locationList?.filter((obj) => obj.city.toLowerCase().includes(word))
        setTempList(filteredValue)
    }
    useEffect(() => {
        let handleClickOutside = (event) => {
            if (locationRef.current && !locationRef.current.contains(event.target))
                setShowLocation(false)
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => {
            document.addEventListener('mousedown', handleClickOutside)
        }
    }, [])
    return (
        <div ref={locationRef} className=' relative w-full ' >
            <input value={value} className=' bg-transparent outline-none ' name={name} placeholder={placeholder}
                onChange={(e) => {
                    onChange(e)
                    setShowLocation(true)
                    sortLocation(e.target.value)
                }} />
            {showLocation && <div className={` bg-white shadow absolute h-[30vh] 
                       ${position == 'bottom' ? '  ' : ' -top-3 -translate-y-[100%] '}
                         overflow-y-auto  p-2 w-full rounded  `}>
                {
                    tempList?.map((obj, indexInput) => (
                        <div onClick={() => {
                            onChange({ target: { name, value: obj.city } });
                            setShowLocation(false)
                        }} className=' cursor-pointer hover:bg-slate-100 '
                            key={indexInput} >
                            {obj.city}
                        </div>
                    ))
                }
                {tempList?.length == 0 && <div className='flex w-full h-full ' >
                    <div className=' m-auto !text-sm ' >
                        No Location Found , Choose nearby City
                    </div>
                </div>}

            </div>}
        </div>
    )
}

export default LocationInputCom