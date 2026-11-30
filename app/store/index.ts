import { configureStore } from "@reduxjs/toolkit";
import logHistoryReducer from "./logHistorySlice";

export const store = configureStore({
  reducer: {
    logHistory: logHistoryReducer,
  },
});

// Infer the `RootState`, `AppDispatch`, and `AppStore` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
