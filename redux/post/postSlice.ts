import { createSlice } from "@reduxjs/toolkit";
import { PostType } from "./postTypes";

const initialState: PostType = {
  posts: [],
};
const postSlice = createSlice({
  name: " posts",
  initialState,
  reducers: {
    setPosts: (state, action) => {
      state.posts = action.payload;
    },
    addPost: (state, action) => {
      state.posts.unshift(action.payload);
    },
  },
});

export const { setPosts, addPost } = postSlice.actions;
export default postSlice.reducer;
