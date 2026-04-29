import DashWrapper from '@/Components/Wrappers/DashWrapper'
import React from 'react'

const EmployeeLayout = ({ children }) => {
    return (
        <div>
            <DashWrapper>
                {children}
            </DashWrapper>
        </div>
    )
}

export default EmployeeLayout