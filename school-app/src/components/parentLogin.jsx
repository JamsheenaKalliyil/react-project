
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { UsignIn } from "../redux/authSlice";
import Swal from "sweetalert2";
import './parentLogin.css'
import { useSelector } from "react-redux";
const ParentLogin = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const studentData=useSelector((state)=>state.students.students)
  const formik = useFormik({
    initialValues: {
      name: "",
      admissionNo: "",
      password: "",
    },

    validationSchema: Yup.object({
      name: Yup.string().required("Student name required"),
      admissionNo: Yup.string().required("Admission number required"),
      password: Yup.string().required("Phone number required"),
    }),

    onSubmit: (values) => {

      // check matching student
      const parent = studentData.find(
        (item) =>
          item.name.toLowerCase() === values.name.toLowerCase() &&
          item.admissionNo === values.admissionNo &&
          item.phone === values.password
      );

      if (parent) {

        // redux auth
        dispatch(
          UsignIn({
            isAuth: true,
            role: "parent",
            id: parent.id,
            studentName: parent.name,
          })
        );

        Swal.fire({
          icon: "success",
          title: "Login Successful",
          timer: 1500,
          showConfirmButton: false,
        });

        navigate("/");

      } else {

        Swal.fire({
          icon: "error",
          title: "Invalid Details",
          text: "Check name, admission number or phone",
        });

      }
    },
  });

  return (
    <div className="parent-login-wrap">

      <form
        className="parent-login-form"
        onSubmit={formik.handleSubmit}
      >

        <h2>Parent Login</h2>

        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={formik.values.name}
          onChange={formik.handleChange}
        />

        <p>{formik.errors.name}</p>

        <input
          type="text"
          name="admissionNo"
          placeholder="Admission Number"
          value={formik.values.admissionNo}
          onChange={formik.handleChange}
        />

        <p>{formik.errors.admissionNo}</p>

        <input
          type="password"
          name="password"
          placeholder="Registered Phone Number"
          value={formik.values.password}
          onChange={formik.handleChange}
        />

        <p>{formik.errors.password}</p>

        <button type="submit">
          Login
        </button>

      </form>
    </div>
  );
};

export default ParentLogin;

