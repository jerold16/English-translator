
import utilReducer from '@/Redux/utilSlice'
import { configureStore } from '@reduxjs/toolkit'
import dataReducer from '@/Redux/dataSlice'

export const store = configureStore({
    reducer: {
        util: utilReducer,
        data: dataReducer
    },
    devTools: true
})