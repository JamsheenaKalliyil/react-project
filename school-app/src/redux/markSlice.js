import { createSlice } from "@reduxjs/toolkit";
 const savedMarks = localStorage.getItem("marks"); 
 const initialState = { marks: savedMarks ? JSON.parse(savedMarks) : [], };
  const marksSlice = createSlice({ name: "marks",
     initialState,
      reducers: { addMark: (state, action) => { state.marks.push(action.payload);
         localStorage.setItem( "marks", JSON.stringify(state.marks) ); }, }, });
          export const { addMark } = marksSlice.actions; 
          export default marksSlice.reducer;