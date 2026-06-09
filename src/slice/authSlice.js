 import toast from "react-hot-toast";
import { loginUser, registerUser } from "../services/authService";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const register = createAsyncThunk(
    'auth/register',
    async(userData, {rejectWithValue}) => {
        console.log(userData);
        try{
const response = await registerUser(userData);
console.log(response);
if(response.status === 200) {
    toast.success(response?.data?.message || 'message');
    return response.data
}
        } catch(error){
            const message = error.response?.data?.message || 'Register failed';
            toast.error(message);
            return rejectWithValue(message);
        }
    }
)
export const login = createAsyncThunk(
    'auth/login',
    async(userData, {rejectWithValue}) => {
        try{
const response = await loginUser(userData);
console.log(response);
if(response.status === 200) {
    toast.success(response?.data?.message || 'message');
    return response.data
}
        } catch(error){
            const message = error.response?.data?.message || 'Register failed';
            toast.error(message);
            return rejectWithValue(message);
        }
    }
)
 const authSlice = createSlice({
    name: 'Practiceauth',
    initialState: {
        user: null,
        token: null,
        error: false,
        loading: false,
        message: ''
    },
    reducers: {
        reset: (state) => {
            state.loading = false;
            state.error = false;
            state.message = '',
            state.user = null,
            state.token = null
        },
        clearError: (state) => {
            state.error = false;
            state.message = '';
        },
    },
    extraReducers: (builder) => {
        builder
        .addCase(register.pending, (state) => {
            state.loading = true;
            state.error = false;
            state.message = '',
            state.user = null,
            state.token = null
        })
       .addCase(register.fulfilled, (state, action) => {
        console.log(action);
        state.loading = false;
        state.error = false;
        state.message = action.payload?.messages;
        state.user = action.payload,
        state.token = action.payload?.token
       })
       .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = true;
        state.message = action.payload,
        state.user = null,
        state.token = null
       })
       .addCase(login.pending, (state) => {
            state.loading = true;
            state.error = false;
            state.message = '',
            state.user = null,
            state.token = null
        })
       .addCase(login.fulfilled, (state, action) => {
        console.log(action);
        state.loading = false;
        state.error = false;
        state.message = '',
        state.user = action.payload,
        state.token = action.payload?.token
       })
       .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = true;
        state.message = action.payload,
        state.user = null,
        state.token = null
       })
    }
 })

 export const { reset, clearError } = authSlice.actions;

 export default authSlice.reducer;