import { createSlice } from '@reduxjs/toolkit'
import {loadStudent} from '../utils/loadData'
const studentSlice=createSlice({
   name:"students",
   initialState:{
    students:loadStudent()|| []
   },
   reducers:{
    addStudent(state,action){
        state.students.push(action.payload)
        localStorage.setItem("students",JSON.stringify(state.students))
    },
    removeStudent(state,action){
     state.students=state.students.filter((item)=>item.id!=action.payload)
     localStorage.setItem("students",JSON.stringify(state.students))
    },
    editStudent(state,action){
        state.students=state.students.map((item)=>(
            item.id==action.payload.id?action.payload:item
        ))
        localStorage.setItem("students",JSON.stringify(state.students))
    }
   }
})
export const {addStudent,removeStudent,editStudent}=studentSlice.actions;
export default studentSlice.reducer

