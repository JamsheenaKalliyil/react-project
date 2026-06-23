
import { createSlice } from "@reduxjs/toolkit";

import { loadAttendance } from "../utils/loadData";
const attendanceSlice = createSlice({

  name: "attendance",

  initialState: {
    attendance: loadAttendance() || null
  },

  reducers: {

    markAttendance(state, action) {

      state.attendance.push(action.payload);

      localStorage.setItem(
        "attendance",
        JSON.stringify(state.attendance)
      );

    }

  }

});

export const {
  markAttendance
} = attendanceSlice.actions;

export default attendanceSlice.reducer;

