'use client'
import React, { useEffect, useState } from 'react'
import InputComponent from '../Inputcomponent/InputComponent'
import { toast } from 'react-toastify'
import {
  createEmployeeAPI, getOtpAPI, getParticularEmployeeDataAPI,
  updateEmployeeDataAPI
} from '@/axios/apiCalls'
import { useRouter } from 'next/navigation'
import { useDispatch } from 'react-redux'
import { setActivePage } from '@/Redux/utilSlice'

const EmployeeCreationForm = ({ signUp, empid, buttonCss }) => {
  let defaultobj = {
    name: '',
    email: '',
    password: '',
    empType: 'employee',
    otp: '',
    permissions: {
      userModule: false
    }
  }
  let permissionObj = {
    userModule: false,
    employeeModule: false
  }
  let navigate = useRouter()
  let [loading, setLoading] = useState()
  let [otpRecevied, setOtpReceived] = useState()
  let dispatch = useDispatch()
  let [permissionData, setPermissionData] = useState(permissionObj)
  let [formData, setFormData] = useState(defaultobj)




  let handleChange = (e) => {
    let { name, value } = e.target
    if (name == 'name' || name == 'email' || name == 'password' || name == 'empType') {
      setOtpReceived('')
      setFormData((prev) => ({ ...prev, otp: '' }))
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }
  let handlePermissionChange = (e) => {
    let { name, value } = e.target
    if (permissionInput.some((obj) => obj.name == name))
      value = !permissionData[name]
    setPermissionData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  let validate = () => {
    let count = 0
    inputFields.forEach((input) => {
      if (input.require && formData[input.name] == '')
        count++
    })
    return count == 0
  }
  let inputFields = [
    { label: 'Username', name: 'name', inputcss: '', show: true, require: true },
    { label: 'Email', name: 'email', inputcss: '', show: true, require: true },
    { label: 'Password', name: 'password', inputcss: '', show: !empid, require: true },
    {
      label: 'Employeement', name: 'empType', inputcss: '', show: true, require: true,
      options: [{ label: 'Select Employeement Type', value: '' },
      { label: 'Employee', value: 'employee' }, { label: 'Admin', value: 'admin' }]
    },
    {
      label: 'Enter Otp', name: 'otp', show: otpRecevied,
    }
  ]
  let permissionInput = [
    { label: 'User Modules', name: 'userModule', type: 'checkbox', show: true },
    { label: 'Employee Modules', name: 'employeeModule', type: 'checkbox', show: true },

  ]



  let getOtpFromBackend = async () => {
    if (validate()) {
      try {
        setLoading('otp')
        let responseData = await getOtpAPI()
        setOtpReceived(responseData.otp)
        toast.success("Otp received")
        setLoading(false)
      } catch (error) {
        console.log(error);
        setLoading(false)
        toast.error('Error occured')
      }
    } else
      toast.warning("Fill all the fields")
  }

  let createEmployee = async () => {
    try {
      console.log(formData, permissionData);
      // return
      let obj = {
        ...formData,
        permissions: permissionData
      }
      setLoading('submit')
      if (empid) {
        await updateEmployeeDataAPI(obj)
        toast.success("Employee updated")
      } else {
        let response = await createEmployeeAPI(obj)
        toast.success('Employee Created')
        setFormData(defaultobj)
        setPermissionData(permissionObj)
      }
      setOtpReceived('')
      setLoading(false)
    } catch (error) {
      console.log(error);

      setLoading(false)
      if (error.response.data?.message)
        toast.error(error.response.data.message)
      else
        toast.error("Error occured")
    }
  }

  let getEmployeeData = async () => {
    try {
      let responseData = await getParticularEmployeeDataAPI(empid)
      setFormData(responseData)
      setPermissionData(responseData.permissions)
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    if (empid) {
      getEmployeeData()
      dispatch(setActivePage('emp'))
    }
  }, [empid])

  return (
    <div>
      <main className={` ${signUp ? '' : ' row container mx-auto bg-white/40 backdrop-blur-md shadow-lg rounded-3xl border border-white/60 p-6 '} `} >
        {!signUp && <div className="mb-6 border-b border-white/50 pb-2">
          <p className='text-2xl font-bold bg-gradient-to-r from-[#F83965] to-[#4A8EFF] bg-clip-text text-transparent' > Employee Information </p>
        </div>}
        {
          inputFields?.filter((obj) => obj.show)?.map((input, index) => (
            <div key={index} className={` ${signUp ? '' : ' col-sm-6 col-lg-4 mb-4 '} `} >
              <InputComponent name={input.name} onChange={handleChange} value={formData[input.name]} type={input.type} options={input.options} label={input.label} />
            </div>
          ))
        }
        {!signUp && <div className=' row container mx-auto mt-8 border-t border-white/50 pt-4 ' >
          <div className="mb-6 border-b border-white/50 pb-2">
             <p className='text-2xl font-bold bg-gradient-to-r from-[#F83965] to-[#4A8EFF] bg-clip-text text-transparent' > Employee Permissions </p>
          </div>
          {
            permissionInput?.filter((obj) => obj.show)?.map((input, index) => (
              <div key={index} className={` ${signUp ? '' : ' col-sm-6 col-lg-4 '} `} >
                <InputComponent name={input.name} onChange={handlePermissionChange}
                  value={permissionData[input.name]}
                  type={input.type} options={input.options} label={input.label} />
              </div>
            ))
          }
        </div>}
      </main>

      {signUp &&
        <div className=' flex justify-end mt-4 ' >
          <button className=' underline  text-slate-800!  fw-medium hover:text-[#F83965] transition-colors '
            onClick={() => navigate.push('/login')} >
            Log In
          </button>
        </div>}
      {signUp && !otpRecevied &&
        <button onClick={() => getOtpFromBackend()} disabled={loading == 'otp'}
          className={buttonCss || 'mt-6 p-3 rounded-xl bg-gradient-to-r from-[#F83965] to-[#FF74D8] hover:from-[#e0335b] hover:to-[#e669c2] text-white px-8 mx-auto flex font-bold tracking-wide shadow-md transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 active:scale-95'} >
          {loading == 'otp' ? 'Loading..' : "Sign Up"}
        </button>}
      {
        (!signUp || otpRecevied) &&
        <div className="flex justify-center mt-8">
            <button onClick={() => createEmployee()} disabled={loading == 'submit'}
            className={buttonCss || `p-3 rounded-xl bg-gradient-to-r from-[#159A8F] to-[#4A8EFF] hover:from-[#138a80] hover:to-[#4280E6] text-white px-10 font-bold tracking-wide shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl active:translate-y-0 active:scale-95`} >
            {loading == 'submit' ? 'Loading...' : 'Submit'}
            </button>
        </div>
      }

    </div>
  )
}

export default EmployeeCreationForm