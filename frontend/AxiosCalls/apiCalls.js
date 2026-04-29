import { axiosInstance } from "./utils"

export const getAllLocationAPI = async () => {
    let response = await axiosInstance.get('/location/')
    console.log(response.data, 'Location');
    return response.data
}


export const getUserOtpAPI = async (mail) => {
    let response = await axiosInstance.get(`/mail/user/${mail}`)
    console.log(response.data, 'OTP Verification');
    return response.data
}

export const updateUserDataAPI = async (data, id) => {
    let response = await axiosInstance.put(`/user/${id}`, data)
    console.log(response.data, 'Updated user data');

    return response.data
}

export const createUserDataAPI = async (obj) => {
    let response = await axiosInstance.post(`/user`, obj)
    console.log(response.data);
    return response.data
}

export const getUserDataByTokenAPI = async () => {
    let response = await axiosInstance.get('/user/token')
    console.log(response.data);
    return response.data
}


export const logInUserAPI = async (obj) => {
    let response = await axiosInstance.post('/auth/user', obj)
    console.log(response.data);
    return response.data
}

export const getAllSyllabusAPI = async (page = 1, limit = 50) => {
    let response = await axiosInstance.get(`/syllabus/get_all?page=${page}&limit=${limit}`)
    console.log(response.data, 'Syllabus Fetch');
    return response.data
}

// Assignments
export const getUserAssignmentsAPI = async () => {
    let response = await axiosInstance.get('/assignment/user/list')
    return response.data?.data
}

export const submitAssignmentAPI = async (data) => {
    let response = await axiosInstance.post('/assignment/submit', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
    })
    return response.data
}