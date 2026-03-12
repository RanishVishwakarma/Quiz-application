import { createSlice } from "@reduxjs/toolkit";

/** question reducer */
export const questionReducer = createSlice({
  name: "questions",
  initialState: {
    queue: [],    // [{ question, options }]
    answers: [],  // [correctAnswerIndex]
    trace: 0,     // current question index
  },
  reducers: {
    startExamAction: (state, action) => {
      const { question, answers } = action.payload;

      state.queue = question;
      state.answers = answers;
      state.trace = 0;
    },

    moveNextAction: (state) => {
      if (state.trace < state.queue.length - 1) {
        state.trace += 1;
      }
    },

    movePrevAction: (state) => {
      if (state.trace > 0) {
        state.trace -= 1;
      }
    },

    resetAllAction: (state) => {
      state.queue = [];
      state.answers = [];
      state.trace = 0;
    },
  },
});

export const {
  startExamAction,
  moveNextAction,
  movePrevAction,
  resetAllAction,
} = questionReducer.actions;

export default questionReducer.reducer;
