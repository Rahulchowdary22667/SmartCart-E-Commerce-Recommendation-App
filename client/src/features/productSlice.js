import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const listProducts = createAsyncThunk('products/list', async (_, thunkAPI) => {
    try {
        const { data } = await axios.get('http://localhost:5000/api/products');
        return data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response && error.response.data.message ? error.response.data.message : error.message);
    }
});

export const listProductDetails = createAsyncThunk('products/details', async (id, thunkAPI) => {
    try {
        const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
        return data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response && error.response.data.message ? error.response.data.message : error.message);
    }
});

const productSlice = createSlice({
    name: 'product',
    initialState: {
        products: [],
        product: { reviews: [] },
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(listProducts.pending, (state) => {
                state.loading = true;
            })
            .addCase(listProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.products = action.payload;
            })
            .addCase(listProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(listProductDetails.pending, (state) => {
                state.loading = true;
            })
            .addCase(listProductDetails.fulfilled, (state, action) => {
                state.loading = false;
                state.product = action.payload;
            })
            .addCase(listProductDetails.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export default productSlice.reducer;
