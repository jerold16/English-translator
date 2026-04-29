import { 
    getAllEmployeeAPI, 
    getAllUserAPI, 
    getAdminAssignmentsAPI, 
    getAssignmentSubmissionsAPI 
} from "@/axios/apiCalls";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"

const initialState = {
    allEmployee: null,
    userData: null,
    assignments: null,
    submissions: null,
    loading: null
}

export let getAllEmployees = createAsyncThunk('data/getAllEmployees', async (_, { rejectWithValue }) => {
    try {
        let responseData = await getAllEmployeeAPI()
        return responseData
    } catch (error) {
        console.log(error);
        return rejectWithValue(error)
    }
})

export let getAllUsers = createAsyncThunk('data/getAllUsers', async ({ page }, { rejectWithValue }) => {
    try {
        let responseData = await getAllUserAPI(page)
        return responseData
    } catch (error) {
        console.log(error);
        return rejectWithValue(error)
    }
})

export let getAdminAssignments = createAsyncThunk('data/getAdminAssignments', async (_, { rejectWithValue }) => {
    try {
        let responseData = await getAdminAssignmentsAPI()
        return responseData
    } catch (error) {
        return rejectWithValue(error)
    }
})

export let getAssignmentSubmissions = createAsyncThunk('data/getAssignmentSubmissions', async (assignmentId, { rejectWithValue }) => {
    try {
        let responseData = await getAssignmentSubmissionsAPI(assignmentId)
        return responseData
    } catch (error) {
        return rejectWithValue(error)
    }
})


export const dataSlice = createSlice({
    name: 'data',
    initialState,
    reducers: {
        setSubmissions: (state, action) => {
            state.submissions = action.payload
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getAllEmployees.pending, (state) => { state.loading = 'allemp' })
            .addCase(getAllEmployees.fulfilled, (state, action) => { state.loading = false; state.allEmployee = action.payload })
            .addCase(getAllEmployees.rejected, (state) => { state.loading = false })

            .addCase(getAllUsers.pending, (state) => { state.loading = 'allusers' })
            .addCase(getAllUsers.fulfilled, (state, action) => { state.loading = false; state.userData = action.payload })
            .addCase(getAllUsers.rejected, (state) => { state.loading = false })

            .addCase(getAdminAssignments.pending, (state) => { state.loading = 'assignments' })
            .addCase(getAdminAssignments.fulfilled, (state, action) => { state.loading = false; state.assignments = action.payload })
            .addCase(getAdminAssignments.rejected, (state) => { state.loading = false })

            .addCase(getAssignmentSubmissions.pending, (state) => { state.loading = 'submissions' })
            .addCase(getAssignmentSubmissions.fulfilled, (state, action) => { state.loading = false; state.submissions = action.payload })
            .addCase(getAssignmentSubmissions.rejected, (state) => { state.loading = false })
    }
})


export let { setSubmissions } = dataSlice.actions
export default dataSlice.reducer