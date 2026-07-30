import { configureStore } from "@reduxjs/toolkit";
import shortlistedReducer from "../features/shortlistedSlice";

export const store = configureStore({
  reducer: {
    shortlisted: shortlistedReducer
  }
}); 