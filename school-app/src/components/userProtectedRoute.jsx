import { useSelector } from "react-redux"
 import { Navigate } from "react-router-dom";
 const AdminProtectedRoute=({children})=>{
    const user=useSelector((state)=>state.auth.user);
    
    if(!user){
        return <Navigate to='/parentLogin' replace/>
    }
   return children
 }
 export default AdminProtectedRoute