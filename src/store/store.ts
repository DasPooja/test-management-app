import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./authSlice";
import testReducer from "./testSlice";
import questionReducer from "./questionSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    test: testReducer,
    questions: questionReducer,
  },
});

export type RootState =
  ReturnType<typeof store.getState>;

export type AppDispatch =
  typeof store.dispatch;