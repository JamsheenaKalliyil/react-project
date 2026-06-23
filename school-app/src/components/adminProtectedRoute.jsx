import { useSelector } from "react-redux"
 import { Navigate } from "react-router-dom";
 const AdminProtectedRoute=({children})=>{
    const admin=useSelector((state)=>state.auth.admin);
    
    if(!admin){
        return <Navigate to='/AsignIn' replace/>
    }
   return children
 }
 export default AdminProtectedRoute