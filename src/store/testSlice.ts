import { createSlice } from "@reduxjs/toolkit";

const testSlice = createSlice({
  name: "test",

  initialState: {
    currentTest: null,
  },

  reducers: {
    setCurrentTest: (state, action) => {
      state.currentTest = action.payload;
    },

    clearCurrentTest: (state) => {
      state.currentTest = null;
    },
  },
});

export const {
  setCurrentTest,
  clearCurrentTest,
} = testSlice.actions;

export default testSlice.reducer;