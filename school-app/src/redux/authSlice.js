// import { createSlice } from "@reduxjs/toolkit";
// import { loadAdmin, loadUser } from "../utils/loadData";
// const authSlice=createSlice({
//     name:'auth',
//     initialState:{
//       admin:loadAdmin() || null,
//       adminReg:null,
//       user:loadUser() || null,
//       userReg:null
      
//     },
//     reducers:{
//       AsignUp(state,action){
//         state.adminReg=action.payload;
//         localStorage.setItem('adminReg',JSON.stringify(action.payload))
//       },
//       AsignIn(state,action){
//          state.admin=action.payload;
//         localStorage.setItem('admin',JSON.stringify(action.payload))
//       },
//        AsignOut(state){
//         state.admin=null;
//         localStorage.removeItem('admin')
//     },
//     UsignUp(state,action){
//         state.userReg=action.payload;
//         localStorage.setItem('userReg',JSON.stringify(action.payload))
//       },
//       UsignIn(state,action){
//          state.user=action.payload;
//         localStorage.setItem('user',JSON.stringify(action.payload))
//       },
//        UsignOut(state){
//         state.user=null;
//         localStorage.removeItem('user')
//     },

//     }
// })

// export const{AsignUp,AsignIn,AsignOut,UsignUp,UsignIn,UsignOut}=authSlice.actions;
// export default authSlice.reducer;



import { createSlice } from "@reduxjs/toolkit";
import { loadAdmin, loadUser } from "../utils/loadData";

const authSlice = createSlice({
  name: "auth",

  initialState: {
    admin: loadAdmin() || null,
    adminReg: null,

    
    user: loadUser() || null,
  },

  reducers: {



    AsignUp(state, action) {
      state.adminReg = action.payload;

      localStorage.setItem(
        "adminReg",
        JSON.stringify(action.payload)
      );
    },

    AsignIn(state, action) {
      state.admin = action.payload;

      localStorage.setItem(
        "admin",
        JSON.stringify(action.payload)
      );
    },

    AsignOut(state) {
      state.admin = null;

      localStorage.removeItem("admin");
    },



    

    UsignIn(state, action) {
      state.user = action.payload;

      localStorage.setItem(
        "user",
        JSON.stringify(action.payload)
      );
    },

    UsignOut(state) {
      state.user = null;

      localStorage.removeItem("user");
    },

  },
});

export const {
  AsignUp,
  AsignIn,
  AsignOut,

  UsignIn,
  UsignOut,

} = authSlice.actions;

export default authSlice.reducer;

