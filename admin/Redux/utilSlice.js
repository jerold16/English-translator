import { getEmployeeDetailsByTokenAPI } from "@/axios/apiCalls";

const { createSlice, createAsyncThunk } = require("@reduxjs/toolkit")

const initialState = {
    activePage: null,
    empData: null,
    loading: null
}

export let getEmployeeDetailByToken = createAsyncThunk('util/getEmployeeDetailByToken', async (_, { rejectWithValue }) => {
    try {
        let responseData = await getEmployeeDetailsByTokenAPI()
        return responseData
    } catch (error) {
        console.log(error, 'Error while the token');
        return rejectWithValue(error)
    }
})

const utilSlice = createSlice({
    name: 'util',
    initialState,
    reducers: {
        setActivePage: (state, action) => {
            state.activePage = action.payload
        },
        setEmpData: (state, action) => {
            state.empData = action.payload
        }
    },
    extraReducers: (builder) => {
        builder
            // Employee Data by the token
            .addCase(getEmployeeDetailByToken.pending, (state) => { state.loading = 'token' })
            .addCase(getEmployeeDetailByToken.fulfilled, (state, action) => { state.loading = false; state.empData = action.payload })
            .addCase(getEmployeeDetailByToken.rejected, (state) => { state.loading = false })
    }
})


export let { setEmpData, setActivePage } = utilSlice.actions
export default utilSlice.reducer