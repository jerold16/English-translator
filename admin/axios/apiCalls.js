import { axiosInstance } from "./axiosInstance"

export const getEmployeeDetailsByTokenAPI = async () => {
    let response = await axiosInstance.get(`/emp/token`, { withCredentials: true })
    console.log(response.data, 'Employee detail');
    return response.data
}


export const getOtpAPI = async () => {
    let response = await axiosInstance.get('/mail/admin')
    console.log(response.data);
    return response.data
}


export const createEmployeeAPI = async (data) => {
    let response = await axiosInstance.post(`/emp/createEmp`, data)
    return response.data
}

export const getOTPforForgot = async (email, type) => {
    let response = await axiosInstance.get(`/auth/forgot?mail=${email}&type=${type}`)
    console.log(response.data);
    return response.data
}


export const updateEmployeeDataAPI = async (data) => {
    let response = await axiosInstance.patch(`/emp/update`, data)
    console.log(response.data);
    return response.data
}


export const getAllEmployeeAPI = async () => {
    let response = await axiosInstance.get('/emp/data', { withCredentials: true })
    console.log(response.data, 'All Employee List');
    return response.data
}

export const getParticularEmployeeDataAPI = async (empid) => {
    let response = await axiosInstance.get(`/emp/data?id=${empid}`, { withCredentials: true })
    console.log(response.data, 'Particular employee data');
    return response.data

}

export const getAllUserAPI = async (page = 1) => {
    let response = await axiosInstance.get(`/user?page=${page}`, { withCredentials: true })
    console.log(response.data, 'All User Data');
    return response.data
}

// Assignments
export const createAssignmentAPI = async (data) => {
    let response = await axiosInstance.post('/assignment/create', data, { withCredentials: true })
    return response.data
}

export const getAdminAssignmentsAPI = async () => {
    let response = await axiosInstance.get('/assignment/admin/list', { withCredentials: true })
    return response.data
}

export const getAssignmentSubmissionsAPI = async (assignmentId) => {
    let response = await axiosInstance.get(`/assignment/submissions/${assignmentId}`, { withCredentials: true })
    console.log(response.data, 'Submissions', assignmentId);

    return response.data?.data
}

export const gradeSubmissionAPI = async (submissionId, data) => {
    let response = await axiosInstance.patch(`/assignment/grade/${submissionId}`, data, { withCredentials: true })
    return response.data
}

export const updateAssignmentAPI = async (id, data) => {
    let response = await axiosInstance.put(`/assignment/update/${id}`, data, { withCredentials: true })
    return response.data
}

export const deleteAssignmentAPI = async (id) => {
    let response = await axiosInstance.delete(`/assignment/delete/${id}`, { withCredentials: true })
    return response.data
}