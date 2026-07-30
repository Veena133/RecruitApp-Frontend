import { createSlice } from "@reduxjs/toolkit";

const shortlistedSlice = createSlice({

  name: "shortlisted",

  initialState:
    JSON.parse(
      localStorage.getItem("shortlisted")
    ) || [],

  reducers: {

    addShortlisted: (state, action) => {

      const exists = state.find(
        candidate => candidate.id === action.payload.id
      );

      if (!exists) {

        alert("Candidate added to shortlist");

        state.push(action.payload);

        localStorage.setItem(
          "shortlisted",
          JSON.stringify(state)
        );

      } else {

        alert("Candidate is already shortlisted");

      }

    },

    removeShortlisted: (state, action) => {

      const updated = state.filter(
        candidate => candidate.id !== action.payload
      );

      localStorage.setItem(
        "shortlisted",
        JSON.stringify(updated)
      );

      return updated;

    }

  }

});

export const {
  addShortlisted,
  removeShortlisted
} = shortlistedSlice.actions;

export default shortlistedSlice.reducer;