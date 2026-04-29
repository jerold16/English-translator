'use client'
import React from 'react'
import Translator from '../Homecom/Translator'
import FrontendDashWrapper from '../Wrappers/FrontendDashWrapper'

const HomePage = () => {
    return (
        <FrontendDashWrapper>
            <div className="container my-0 flex min-h-[100vh] py-0 mx-auto ">
                <Translator />
            </div>
        </FrontendDashWrapper>
    )
}

export default HomePage