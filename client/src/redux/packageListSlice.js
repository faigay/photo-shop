import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
 import * as packageService from "../services/packageService";
 import { fetchPackages,purchasePackage } from "../services/packageService";
import { MyPurchaseSlice } from "./MyPurchasesSlice";

export const getPackages = createAsyncThunk(
  'packages/getPackages',//action.type
  async () => {
    const res = await fetchPackages();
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

export const buyPackage = createAsyncThunk(
  "packages/buyPackage",
  async (p) => {
    // try {
      const res = await purchasePackage(p);
      return res.data;
    // } catch (err) {
    //    return thunkAPI.rejectWithValue(err.response?.data || err.message);
    // }
  }
);


export const packageListSlice = createSlice({
  name: "packages",
  initialState: {
    package: [],
    
  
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
      .addCase(getPackages.fulfilled, (state, action) => {
         state.loading = false;
        state.package = action.payload;// action.payload=res.data
      })
      // הפעולה נכשלה
      builder.addCase(getPackages.rejected, (state, action) => {
         state.loading = false;
        state.error = action.payload;
      })
     .addCase(buyPackage.fulfilled, (state, action) => {
        alert("החבילה נרכשה בהצלחה");
       });
  }
})


export default packageListSlice.reducer;



