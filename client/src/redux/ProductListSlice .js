import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
 import * as packageService from "../services/packageService";
 import { fetchProduct } from "../services/productService";
import { MyPurchaseSlice } from "./MyPurchasesSlice";

export const getProducts = createAsyncThunk(
  'Products/getProducts',//action.type
  async () => {
    const res = await fetchProduct();
    //console.log(res);
    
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

export const productListSlice = createSlice({
  name: "product",
  initialState: {
    products: [],
    
  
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
      .addCase(getProducts.fulfilled, (state, action) => {
         state.loading = false;
        state.products = action.payload;// action.payload=res.data
      })
      // הפעולה נכשלה
      builder.addCase(getProducts.rejected, (state, action) => {
         state.loading = false;
        state.error = action.payload;
      })
     
  }
})


export default productListSlice.reducer;



