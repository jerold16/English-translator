'use client'
import { useRouter } from 'next/navigation'
import React from 'react'

const BackButton = ({ path }) => {
    let navigate = useRouter()
    return (
        <div>
            <button onClick={() => {
                if (path)
                    navigate.push(path)
                else
                    navigate.back()
            }} className='px-4 bg-black text-white p-2 rounded  ' >
                Back
            </button>
        </div>
    )
}

export default BackButton