import { getAllLocationAPI, getUserDataByTokenAPI, getUserAssignmentsAPI } from "@/AxiosCalls/apiCalls"

const { createSlice, createAsyncThunk } = require("@reduxjs/toolkit")

const initialState = {
    activePage: null,
    loginModal: false,
    signUpModal: false,
    locationList: null,
    loading: null,
    userData: null,
    userAssignments: null
}


export const getUserDataByToken = createAsyncThunk('util/getUserDataByToken', async (_, { rejectWithValue }) => {
    try {
        let responseData = await getUserDataByTokenAPI()
        return responseData

    } catch (error) {
        console.log(error);
        return rejectWithValue(error)
    }
})

export const getAllLocation = createAsyncThunk('util/locationList', async (_, { rejectWithValue }) => {
    try {
        let responseData = await getAllLocationAPI()
        return responseData
    } catch (error) {
        console.log(error);
        return rejectWithValue(error)
    }
})

export const getUserAssignments = createAsyncThunk('util/getUserAssignments', async (_, { rejectWithValue }) => {
    try {
        let responseData = await getUserAssignmentsAPI()
        return responseData
    } catch (error) {
        return rejectWithValue(error)
    }
})



const utilSlice = createSlice({
    name: 'util',
    initialState,
    reducers: {
        setUserData: (state, action) => {
            state.userData = action.payload
        },
        setActivePage: (state, action) => {
            state.activePage = action.payload
        },
        setLoginModel: (state, action) => {
            state.loginModal = action.payload
        },
        setSignUpModal: (state, action) => {
            state.signUpModal = action.payload
        },
        setLocationList: (state, action) => {
            state.locationList = action.payload
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getAllLocation.pending, (state) => { state.loading = 'location' })
            .addCase(getAllLocation.fulfilled, (state, action) => { state.locationList = action.payload; state.loading = false })
            .addCase(getAllLocation.rejected, (state, action) => { state.loading = false })
            // Get user data by token
            .addCase(getUserDataByToken.pending, (state) => { state.loading = 'user' })
            .addCase(getUserDataByToken.fulfilled, (state, action) => { state.userData = action.payload; state.loading = false })
            .addCase(getUserDataByToken.rejected, (state) => { state.loading = false })
            
            .addCase(getUserAssignments.pending, (state) => { state.loading = 'assignments' })
            .addCase(getUserAssignments.fulfilled, (state, action) => { state.userAssignments = action.payload; state.loading = false })
            .addCase(getUserAssignments.rejected, (state) => { state.loading = false })
    }
})


export let { setActivePage, setLoginModel, setUserData,
    setLocationList, setSignUpModal } = utilSlice.actions
export default utilSlice.reducer