import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  result: [],   // selected option per question index
  userId: null,
};

export const resultReducer = createSlice({
  name: "result",
  initialState,
  reducers: {
    setUserIdAction: (state, action) => {
      state.userId = action.payload;
    },

    /** set / update answer for current question */
    updateResultAction: (state, action) => {
      const { trace, selected } = action.payload;
      state.result[trace] = selected;
    },

    resetResultAction: (state) => {
      state.result = [];
      state.userId = null;
    },
  },
});

export const {
  setUserIdAction,
  updateResultAction,
  resetResultAction,
} = resultReducer.actions;

export default resultReducer.reducer;
