import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const Fetchpost = createAsyncThunk("Posts/Fetchpost", async () => {
  const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
  const data = res.data;
  console.log(data);
  return data;
});

const PostSlice = createSlice({
  name: "Posts",
  initialState: {
    Posts: [],
    loading: false,
    error: null,
  },

  extraReducers: (builders) => {
    builders
      .addCase(Fetchpost.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(Fetchpost.fulfilled, (state, action) => {
        state.loading = false;
        state.Posts = action.payload;
      })
      .addCase(Fetchpost.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});
export const Postreducer = PostSlice.reducer;
export default Fetchpost;
