<<<<<<< HEAD
import { createSlice } from "@reduxjs/toolkit";

const initialState = {   
    status: false,
    userData: null
}

const authslice = createSlice({
    name: "Auth",
    initialState,   
    reducers:{
        login : (state,action) => {
            state.status = true
            state.userData = action.payload.userData
        },
        logout : (state) => {
            state.status = false
            state.userData = null    
        }
    }
})

export const {login,logout} = authslice.actions
=======
import { createSlice } from "@reduxjs/toolkit";

const initialState = {   
    status: false,
    userData: null
}

const authslice = createSlice({
    name: "Auth",
    initialState,   
    reducers:{
        login : (state,action) => {
            state.status = true
            state.userData = action.payload.userData
        },
        logout : (state) => {
            state.status = false
            state.userData = null    
        }
    }
})

export const {login,logout} = authslice.actions
>>>>>>> 205dadaabe4efdf4cd52e649dd8216445558cd9a
export default authslice.reducer