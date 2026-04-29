import Image from 'next/image'
import React from 'react'
import companyLogo from '../../public/Logo/meridalogo2.png'
import { useRouter } from 'next/navigation'
const LogoCom = ({ size }) => {
    let navigate = useRouter()
    return (
        <div>
            <Image onClick={()=>navigate.push('/')} src={companyLogo} alt='CompanyLogo' width={size || 100} height={size || 100}
                className=' cursor-pointer w-[8rem] ' />
        </div>
    )
}

export default LogoCom