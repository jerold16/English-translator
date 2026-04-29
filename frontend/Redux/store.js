import { configureStore } from "@reduxjs/toolkit";
import utilReducer from '@/Redux/utilSlice'


export const store = configureStore({
    reducer: {
        util: utilReducer
    },
    devTools: true
})