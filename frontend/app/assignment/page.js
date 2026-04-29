'use client'
import UserAssignmentPage from '@/Components/Page/UserAssignmentPage'
import FrontendDashWrapper from '@/Components/Wrappers/FrontendDashWrapper'
import React from 'react'
import ProtectWrapper from '../../Components/Wrappers/ProtectWrapper'

const page = () => {
    return (
        <ProtectWrapper>
            <FrontendDashWrapper>
                <UserAssignmentPage />
            </FrontendDashWrapper>
        </ProtectWrapper>
    )
}

export default page
