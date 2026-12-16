import { createSlice } from "@reduxjs/toolkit";

let authSlice = createSlice({
    name:'Auth',
    initialState:{
        employee:null,
        isloading:false,
    },
    reducers:{
        addEmployee:(state,action)=>{
            state.employee = action.payload
            state.isloading = false;
        },
        removeEmployee:(state)=>{
            state.employee=null;
            state.isloading=false;
        },
    },
});

export let {addEmployee,removeEmployee} =authSlice.actions
export default authSlice.reducer