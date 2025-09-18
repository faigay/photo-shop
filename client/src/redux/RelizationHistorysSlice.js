import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

 import { fetchRetalizations } from "../services/relizationHistorysServices";


export const getRealizations = createAsyncThunk(
  'packages/getPackages',//action.type
  async (u) => {
    const res = await fetchRetalizations(u);
    console.log(res);
    
    return res.data;
  }
  //     return res.data;
  // async (_, thunkAPI) => {
  //   try {
  //     const res = await packageService.fetchPackages();
  //     return res.data;
  //   } catch (err) {
  //     return thunkAPI.rejectWithValue(err.response?.data || err.message);
  //   }
  // }
);




export const relizationHistorysSlice = createSlice({
  name: "relizations",
  initialState: {
    relizations: [],
    
  
    loading: false,
    error: null,
  }, 
  extraReducers: (builder) => {
    builder
    //// אמצע פעולה
      // .addCase(getPackages.pending, (state) => {
      //   state.loading = true;
      // })
      // הפעולה הצליחה
      .addCase(getRealizations.fulfilled, (state, action) => {
         state.loading = false;
        state.relizations = action.payload;// action.payload=res.data
      })
      // הפעולה נכשלה
      builder.addCase(getRealizations.rejected, (state, action) => {
         state.loading = false;
        state.error = action.payload;
      })
     
  }
})


export default relizationHistorysSlice.reducer;



