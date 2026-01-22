import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const userInfoFromStorage = localStorage.getItem('userInfo')
    ? JSON.parse(localStorage.getItem('userInfo'))
    : null;

export const login = createAsyncThunk('user/login', async ({ email, password }, thunkAPI) => {
    try {
        const config = {
            headers: {
                'Content-Type': 'application/json',
            },
        };

        const { data } = await axios.post(
            'http://localhost:5000/api/users/login',
            { email, password },
            config
        );

        localStorage.setItem('userInfo', JSON.stringify(data));
        return data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response && error.response.data.message ? error.response.data.message : error.message);
    }
});

export const logout = createAsyncThunk('user/logout', async () => {
    localStorage.removeItem('userInfo');
});

const userSlice = createSlice({
    name: 'user',
    initialState: {
        userInfo: userInfoFromStorage,
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(login.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.loading = false;
                state.userInfo = action.payload;
            })
            .addCase(login.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(logout.fulfilled, (state) => {
                state.userInfo = null;
            });
    },
});

export default userSlice.reducer;
