import EmployeeCreationForm from '@/Components/Forms/EmployeeCreationForm'
import React from 'react'

const ParticularEmployeeData = ({ params }) => {
    let { empid } = params
    return (
        <div>
            <EmployeeCreationForm empid={empid}  />
        </div>
    )
}

export default ParticularEmployeeData