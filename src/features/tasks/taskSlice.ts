import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import taskService from './taskService';

export const fetchTasks = createAsyncThunk('tasks/fetch', async (params: any, thunkAPI) => {
    try { return await taskService.getTasks(params); } catch (e: any) { return thunkAPI.rejectWithValue(e.message); }
});
export const addTask = createAsyncThunk('tasks/add', async (formData: FormData, thunkAPI) => {
    try { return await taskService.createTask(formData); } catch (e: any) { return thunkAPI.rejectWithValue(e.message); }
});
export const removeTask = createAsyncThunk('tasks/remove', async (id: string, thunkAPI) => {
    try { await taskService.deleteTask(id); return id; } catch (e: any) { return thunkAPI.rejectWithValue(e.message); }
});
export const editTask = createAsyncThunk('tasks/edit', async ({ id, data }: { id: string, data: any }, thunkAPI) => {
    try { return await taskService.updateTask(id, data); } catch (e: any) { return thunkAPI.rejectWithValue(e.message); }
});

const slice = createSlice({
    name: 'tasks',
    initialState: { tasks: [], loading: false, error: null as string | null },
    reducers: {},
    extraReducers: (b) => {
        b.addCase(fetchTasks.fulfilled, (s, a) => { s.tasks = a.payload; })
            .addCase(addTask.fulfilled, (s, a) => { s.tasks.unshift(a.payload); })
            .addCase(removeTask.fulfilled, (s, a) => { s.tasks = s.tasks.filter((t: any) => t._id !== a.payload); })
            .addCase(editTask.fulfilled, (s, a) => { s.tasks = s.tasks.map((t: any) => t._id === a.payload._id ? a.payload : t); });
    }
});
export default slice.reducer;
