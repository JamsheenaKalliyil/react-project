import { configureStore } from '@reduxjs/toolkit'
import studentSlice from './studentSlice'
import authSlice from './authSlice'
import attendaceSlice from './attendanceSlice'
import markSlice from './markSlice'
export const store = configureStore({
  reducer: {
    students: studentSlice,
    auth:authSlice,
    attendance:attendaceSlice,
    marks:markSlice
  }
})