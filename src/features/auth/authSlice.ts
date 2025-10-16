import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../utils/api';
export const register = createAsyncThunk(
    'auth/register',
    async (
        data: { name: string, email: string, password: string }) => {
        const res = await api.post('/users/register', data);
        return res.data;
    });
export const login = createAsyncThunk(
    'auth/login',
    async (data: { email: string; password: string }) => {
        const res = await api.post('/users/login', data);
        const { token, user } = res.data;
        localStorage.setItem('token', token);
        return { token, user };
    }
);
export const logout = createAsyncThunk(
    'auth/logout',
    async () => {
        localStorage.removeItem('token');
        return null;
    });
const slice = createSlice(
    {
        name: 'auth',
        initialState: { user: null, loading: false, error: null as string | null },
        reducers: {},
        extraReducers: (b) => {
            b.addCase(register.pending, (s) => { s.loading = true; })
            .addCase(register.fulfilled, (s, a) => { 
                s.loading = false; s.user = a.payload; 
            })
            .addCase(register.rejected, (s, a) => { 
                s.loading = false; s.error = a.error.message || 'error'; 
            })
            .addCase(login.fulfilled, (state, action) => {
                state.user = action.payload.user;
                state.loading = false;
                state.error = null;
            }).addCase(logout.fulfilled, (s) => { s.user = null; });
        }
    });
export default slice.reducer;