
import { useFormik } from "formik";
import * as Yup from "yup";

import { useDispatch } from "react-redux";

import { AsignIn } from "../redux/authSlice";

import Swal from "sweetalert2";

import { useNavigate } from "react-router-dom";

import "./form.css";

const AdminSignin = () => {

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const formik = useFormik({

    initialValues: {
      email: "",
      password: ""
    },

    validationSchema: Yup.object({

      email: Yup.string()
        .email("Invalid email")
        .required("Email required"),

      password: Yup.string()
        .required("Password required")

    }),

    onSubmit: (value) => {

      const adminData = JSON.parse(
        localStorage.getItem("adminReg")
      );

      if (!adminData) {

        Swal.fire({
          title: "No Admin Found",
          text: "Please signup first",
          icon: "error"
        });

        return;
      }

      if (
        adminData.email !== value.email ||
        adminData.password !== value.password
      ) {

        Swal.fire({
          title: "Invalid Credentials",
          text: "Email or Password incorrect",
          icon: "error"
        });

        return;
      }

      dispatch(AsignIn(adminData));

      formik.resetForm();

      Swal.fire({
        title: "Success",
        text: "Login Successful",
        icon: "success",
        confirmButtonText: "Go To Dashboard"
      }).then((result) => {

        if (result.isConfirmed) {

          navigate("/admin");

        }

      });

    }

  });

  return (

    <div className="form-wrap">

      <form onSubmit={formik.handleSubmit}>

        <input
          type="email"
          placeholder="Enter Email"
          name="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        {
          formik.touched.email &&
          formik.errors.email && (
            <p className="errors">
              {formik.errors.email}
            </p>
          )
        }

        <input
          type="password"
          placeholder="Enter Password"
          name="password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
        />

        {
          formik.touched.password &&
          formik.errors.password && (
            <p className="errors">
              {formik.errors.password}
            </p>
          )
        }

        <button type="submit">
          Sign In
        </button>

      </form>

    </div>

  );

};

export default AdminSignin;

