'use client'
import React from 'react'
import PracticePage from '../../Components/Page/PracticePage'
import ProtectWrapper from '../../Components/Wrappers/ProtectWrapper'

const page = () => {
    return (
        <div>
            <ProtectWrapper>
                <PracticePage />
            </ProtectWrapper>
        </div>
    )
}

export default page
