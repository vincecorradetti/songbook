import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "./index";

export interface HistoryState {
  value: string[];
}

const initialState: HistoryState = {
  value: [],
};

export const logHistorySlice = createSlice({
  name: "logHistory",
  initialState,
  reducers: {
    update: (state, action: PayloadAction<string>) => {
      state.value.push(action.payload);
    },
  },
});

export const { update } = logHistorySlice.actions;
export const selectLogHistory = (state: RootState) => state.logHistory.value;
export default logHistorySlice.reducer;
