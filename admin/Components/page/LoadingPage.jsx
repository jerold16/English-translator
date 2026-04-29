import React from 'react'
import { Spinner } from 'react-bootstrap'

const LoadingPage = ({ h }) => {
    return (
        <div className={` ${h ? h : 'min-h-[100vh]'}  flex `} >
            <Spinner className=' m-auto ' />
        </div>
    )
}

export default LoadingPage