// https://jsonplaceholder.typicode.com/todos
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchTodos = createAsyncThunk("fetchTodo", async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos");
    const data = await response.json();
    return data;
})

const todoSlice = createSlice({
  name: "todo",
  initialState: {
    isLoading : false,
    data : null,
    isError : false
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchTodos.pending, (state,action) => {
        state.isLoading = true;
    }),
    builder.addCase(fetchTodos.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
    }),
    builder.addCase(fetchTodos.rejected, (state, action) => {
        console.log("error", action.payload)
        state.isLoading = false,
        state.isError = true
    })
  }
});

export const todoActions = todoSlice.actions;

export default todoSlice.reducer;
