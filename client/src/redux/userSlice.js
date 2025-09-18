import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { login, signup } from "../services/userService";




 

export const fetchLogin = createAsyncThunk(
    'users/fetchLogin',
    async (user) => {
       
        const users = await login(user);
        return users;
    }
)

export const fetchSignup = createAsyncThunk(
    'users/fetchSignup',
    async (user) => {
        const userS = await signup(user);
        return userS;
    }
)
export const userSlice = createSlice({
    name: 'user',
    initialState :{
        user: {},
        error: "",
        loading: false
    },
    reducers: {
        logOutU(state) {
            state.user = { ...initialState.user };
            state.error = '';
            localStorage.removeItem("root");
        }
    },
    extraReducers: (builder) => {

        builder.addCase(fetchSignup.fulfilled, (state, action) => {
            console.log("fulfilled");
            state.user = action.payload.data
            console.log(state.user);
        })
        builder.addCase(fetchLogin.fulfilled, (state, action) => {
            state.user = action.payload.data
            console.log(state.user);
            
        })
        //הצליחה
        
        //נכשלה
        builder.addCase(fetchSignup.rejected, (state, action) => {
            state.error = action.error.message || 'wrong';
        });
        

    }
})
export default userSlice.reducer;
