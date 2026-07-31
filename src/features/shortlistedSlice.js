import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

function getStoredShortlisted() {
  try {
    return JSON.parse(localStorage.getItem("shortlisted")) || [];
  } catch (error) {
    console.error("Failed to load shortlisted candidates", error);
    return [];
  }
}

const shortlistedSlice = createSlice({
  name: "shortlisted",

  initialState: getStoredShortlisted(),

  reducers: {
    setShortlistedCandidates: (state, action) => {
      const updated = Array.isArray(action.payload) ? action.payload : [];
      localStorage.setItem("shortlisted", JSON.stringify(updated));
      return updated;
    },

    addShortlisted: (state, action) => {
      const existingIndex = state.findIndex(
        candidate => candidate.id === action.payload.id
      );

      if (existingIndex === -1) {
        toast.success("Candidate added to shortlist");

        const updated = [...state, action.payload];
        localStorage.setItem("shortlisted", JSON.stringify(updated));
        return updated;
      }

      const updated = state.map(candidate =>
        candidate.id === action.payload.id ? action.payload : candidate
      );

      localStorage.setItem("shortlisted", JSON.stringify(updated));
      toast.warning("Candidate is already shortlisted");
      return updated;
    },

    removeShortlisted: (state, action) => {
      const updated = state.filter(
        candidate => candidate.id !== action.payload
      );

      localStorage.setItem("shortlisted", JSON.stringify(updated));
      return updated;
    }
  }
});

export const {
  setShortlistedCandidates,
  addShortlisted,
  removeShortlisted
} = shortlistedSlice.actions;

export default shortlistedSlice.reducer;