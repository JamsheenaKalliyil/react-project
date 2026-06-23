import { useFormik } from "formik";
 import * as Yup from 'yup'
import { useSelector,useDispatch } from "react-redux";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { AsignUp } from "../redux/authSlice";
import './form.css'
const AdminSignup=()=>{
  const dispatch=useDispatch();
  const navigate=useNavigate();
  const admin=useSelector((state)=>state.auth.admin)
    const formik=useFormik({
        initialValues:{
            name:'',
            teacherId:'',
            
            email:'',
            password:'',
            cpassword:''

        },
        validationSchema:Yup.object({
          name:Yup.string().matches(/^[A-Za-z ]+$/, "Only letters allowed").required("Name required"),
          teacherId:Yup.string() .length(6, "ID must be 6 characters"). required("Teacher ID required"),
         
          email: Yup.string().email("Invalid email").required("Email is required"),
  
          password: Yup.string().min(6, "Minimum 6 characters").required("Password is required"),
  
  

         cpassword: Yup.string().oneOf([Yup.ref("password")], "Passwords must match").required("Confirm password is required")
  
  
  
        }),
        onSubmit:(value)=>{
 
          if(admin){
             Swal.fire({
    title: " Already logged in",
    text: "Admin already logged in",
    icon: "error"
  });

  return;
          }
     dispatch(AsignUp(value))
     formik.resetForm();
     Swal.fire({
  title: "Success",
  text: "Signup Successful",
  icon: "success",
  confirmButtonText: "Go To Sign In"
}).then((result) => {

  if (result.isConfirmed) {

    navigate("/Asignin");

  }

});

        }
    
    })
    return(
        <div className="form-wrap">
             <form onSubmit={formik.handleSubmit}>
        {/* Name */}
        <input
          type="text"
          placeholder="Enter your name"
          name="name"
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        {formik.touched.name && formik.errors.name && <p className="errors">{formik.errors.name}</p>}


         <input 
         type="text" 
         placeholder="Teacher's ID" 
         name="teacherId" 
         value={formik.values.teacherId} 
         onChange={formik.handleChange} 
         onBlur={formik.handleBlur}
         />
          {formik.touched.teacherId && formik.errors.teacherId && <p className="errors">{formik.errors.teacherId}</p>}
        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          name="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.email && formik.errors.email && <p className="errors">{formik.errors.email}</p>}

        {/* Password */}
        <input
          type="password"
          placeholder="Enter your password"
          name="password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.password && formik.errors.password && (
          <p className="errors">{formik.errors.password}</p>
        )}

        {/* Confirm Password */}
        <input
          type="password"
          placeholder="Confirm password"
          name="cpassword"
          value={formik.values.cpassword}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />
        {formik.touched.cpassword && formik.errors.cpassword && (
          <p className="errors">{formik.errors.cpassword}</p>
        )}

        <button type="submit">Submit</button>
      </form>
        
        </div>
    )
}
export default AdminSignup
















