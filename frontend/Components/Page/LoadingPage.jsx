import React from 'react'
import { Spinner } from 'react-bootstrap'

const LoadingPage = ({ height }) => {
    return (
        <main className={` ${height ? height : ' min-h-[100vh] '} flex `} >
            <Spinner className=' m-auto ' />
        </main>
    )
}

export default LoadingPage
