import { useSelector,useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import "./adminStudents.css";
const AdminStudents=()=>{
    const students=useSelector((state)=>state.students.students)
    return(
        <div className="adminStudent-wrap">
            <h1 className="heading">EDIFY INTERNATIONAL SCHOOL:STD-3:DIV-B</h1>
          <div className="stdnt-card-wrap" > 
         {students.map((item)=>(
            <div className="stnt-card" key={item.id}>
             <p className="std-name">Name:{item.name}</p>
              <p className="std-data">AdmnNo:{item.admissionNo}</p>
              <p className="std-data">Place:{item.place}</p>
              <p className="std-data">Phone:{item.phone}</p>
                <div className="top-rmv-btn">
                     
                      <Link
 to={`/studentsDtls/${item.id}`}
 className="btn btn-success"
>
 ViewMore
</Link>
                      </div>
                      
                </div>
         ))}
         </div>
         <div className="add-update">
           <Link to="/addStudents" className="btn btn-success d-inline-block">
  Add Student
</Link>


         </div>
        </div>
    )
}
export default AdminStudents