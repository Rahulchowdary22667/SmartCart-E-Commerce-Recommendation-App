import { configureStore } from '@reduxjs/toolkit';
import productReducer from './features/productSlice';
import cartReducer from './features/cartSlice';
import userReducer from './features/userSlice';

export const store = configureStore({
    reducer: {
        productList: productReducer,
        cart: cartReducer,
        userLogin: userReducer,
    },
});
