import { createSlice } from "@reduxjs/toolkit";

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  solution: string;
  difficulty: string;
  topic: string;
  subTopic: string;
}

interface QuestionState {
  questions: Question[];
}

const initialState: QuestionState = {
  questions: [],
};

const questionSlice = createSlice({
  name: "questions",

  initialState,

  reducers: {
    addQuestion: (state, action) => {
      state.questions.push(action.payload);
    },

    updateQuestion: (state, action) => {
      const index = state.questions.findIndex(
        q => q.id === action.payload.id
      );

      if (index !== -1) {
        state.questions[index] = action.payload;
      }
    },

    deleteQuestion: (state, action) => {
      state.questions = state.questions.filter(
        q => q.id !== action.payload
      );
    },

    clearQuestions: (state) => {
      state.questions = [];
    },
  },
});

export const {
  addQuestion,
  updateQuestion,
  deleteQuestion,
  clearQuestions,
} = questionSlice.actions;

export default questionSlice.reducer;