import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
 import * as purchaseService from "../services/purchaseService";
 import { purchasePackage } from "../services/packageService";
 import {upDatepurchas} from "../services/purchaseService"
// import { useSelector } from "react-redux";
//  const user=useSelector((state)=>state.user.user)
export const getPurchases = createAsyncThunk(
  "purchases/getPurchases",
  async () => {
    const res = await purchaseService.fetchpurchases(user);
    return res.data;
  } 
);

// export const buyPackage = createAsyncThunk(
//   "packages/buyPackage",
//   async (packageId, thunkAPI) => {
//     try {
//       const res = await purchasePackage(packageId);
//       return res.data;
//     } catch (err) {
//       return thunkAPI.rejectWithValue(err.response?.data || err.message);
//     }
//   }
// );
export const upDatePoints = createAsyncThunk(
  "purches/upDatePoints",
  async (p) => {
    console.log(p);
      const res = await upDatepurchas(p);
      return res.data;
    
  }
);

export const MyPurchaseSlice = createSlice({
  name: "purchases",
  initialState: {
    purchases: [],
    
    loading: false,
    error: null,
  },
 
  extraReducers: (builder) => {
    builder
    // אמצע פעולה
      .addCase(getPurchases.pending, (state) => {
        state.loading = true;
      })
      // הפעולה הצליחה
      .addCase(getPurchases.fulfilled, (state, action) => {
        state.loading = false;
        state.purchases = action.payload;// action.payload=res.data
      })
      // הפעולה נכשלה
      .addCase(getPurchases.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // .addCase(upDatePoints.rejected,(state, action) => {
      //   state.loading = false;
      //   state.error = action.payload;
      // })
      .addCase(upDatePoints.fulfilled, (state, action) => {
              alert("החבילה נרכשה בהצלחה");
       });
  },
});

export default MyPurchaseSlice.reducer;


