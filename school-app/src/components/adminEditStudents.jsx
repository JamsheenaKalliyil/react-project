import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";

import { editStudent } from "../redux/studentSlice";

import "./adminAddStudents.css";
import Swal from "sweetalert2";
import { useParams } from "react-router-dom";
const EditStudents = () => {
  const dispatch = useDispatch();

  const students = useSelector((state) => state.students.students);
  const { id } = useParams();
  const selectedStudent = students.find((item) => item.id == id);
  const formik = useFormik({
    enableReinitialize: true,

    initialValues: {
      name: selectedStudent?.name || "",
      admissionNo: selectedStudent?.admissionNo || "",
      place: selectedStudent?.place || "",
      gender: selectedStudent?.gender || "",
      dob: selectedStudent?.dob || "",
      age: selectedStudent?.age || "",
      fatherName: selectedStudent?.fatherName || "",
      motherName: selectedStudent?.motherName || "",
      address: selectedStudent?.address || "",
      phone: selectedStudent?.phone || "",
      transportation: selectedStudent?.transportation || "",
      busPoint: selectedStudent?.busPoint || "",
      busNumber: selectedStudent?.busNumber || "",
      studentClass: selectedStudent?.studentClass || "",
      division: selectedStudent?.division || "",
    },

    validationSchema: Yup.object({
      name: Yup.string()

        .matches(/^[A-Za-z ]+$/, "Only letters allowed")

        .required("Name required"),

      admissionNo: Yup.string()

        .matches(/^[0-9]+$/, "Only numbers allowed")

        .length(6, "Admission number must be 6 digits")

        .required("Admission number required"),

      place: Yup.string().required("Place required"),

      gender: Yup.string()

        .oneOf(["Male", "Female", "Other"], "Select valid gender")

        .required("Gender required"),

      dob: Yup.string().required("Date of birth required"),

      age: Yup.number()

        .min(2, "Minimum age is 2")

        .max(25, "Maximum age is 25")

        .required("Age required"),

      fatherName: Yup.string()

        .matches(/^[A-Za-z ]+$/, "Only letters allowed")

        .required("Father name required"),

      motherName: Yup.string()

        .matches(/^[A-Za-z ]+$/, "Only letters allowed")

        .required("Mother name required"),

      address: Yup.string().required("Address required"),

      phone: Yup.string()

        .matches(/^[0-9]+$/, "Only numbers allowed")

        .length(10, "Phone must be 10 digits")

        .required("Phone required"),

      transportation: Yup.string()

        .oneOf(["Yes", "No"], "Select valid option")

        .required("Transportation required"),

      busPoint: Yup.string()

        .when("transportation", {
          is: "Yes",

          then: () => Yup.string().required("Bus point required"),
        }),

      busNumber: Yup.string()

        .when("transportation", {
          is: "Yes",

          then: () => Yup.string().required("Bus number required"),
        }),

      studentClass: Yup.string()

        .required("Class required"),

      division: Yup.string()

        .matches(/^[A-Z]+$/, "Only capital letters allowed")

        .required("Division required"),
    }),

    onSubmit: async (values, action) => {
      if (!values.gender) {
        Swal.fire({
          icon: "error",
          title: "Missing Fields",
          text: "Please fill all fields including gender",
        });

        return;
      }

      const result = await Swal.fire({
        title: "Are you sure?",
        text: "Do you want to update this student?",
        icon: "question",
         width: "400px",
          buttonsStyling: false,
        showCancelButton: true,
        confirmButtonText: "Yes, Update",
        cancelButtonText: "Cancel",
        customClass: {
    confirmButton: "btn btn-success mx-2",
    cancelButton: "btn btn-danger mx-2",
  },
      });
      if (result.isConfirmed) {
        const updatedStudent = { ...values, id: selectedStudent.id };
        dispatch(editStudent(updatedStudent));
        Swal.fire({
          icon: "success",
          title: "Updated",
          text: "Student updated successfully",
        });
        action.resetForm();
      }
    },
  });

  return (
    <div className="add-stdnt-wrap">
      <form className="add-stdnts" onSubmit={formik.handleSubmit}>
        <h2>Edit Student</h2>

        <input
          type="text"
          placeholder="Student Name"
          name="name"
          onChange={formik.handleChange}
          value={formik.values.name}
        />

        <p className="error">{formik.errors.name}</p>

        <input
          type="text"
          placeholder="Admission No"
          name="admissionNo"
          onChange={formik.handleChange}
          value={formik.values.admissionNo}
        />

        <p className="error">{formik.errors.admissionNo}</p>

        <input
          type="text"
          placeholder="Place"
          name="place"
          onChange={formik.handleChange}
          value={formik.values.place}
        />

        <p className="error">{formik.errors.place}</p>

        <div className="radio-wrap">
          <label>
            <input
              type="radio"
              name="gender"
              value="Male"
              onChange={formik.handleChange}
            />
            Male
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="Female"
              onChange={formik.handleChange}
            />
            Female
          </label>

          <label>
            <input
              type="radio"
              name="gender"
              value="Other"
              onChange={formik.handleChange}
            />
            Other
          </label>
        </div>

        <p className="error">{formik.errors.gender}</p>

        <input
          type="date"
          name="dob"
          onChange={formik.handleChange}
          value={formik.values.dob}
        />

        <p className="error">{formik.errors.dob}</p>

        <input
          type="number"
          placeholder="Age"
          name="age"
          onChange={formik.handleChange}
          value={formik.values.age}
        />

        <p className="error">{formik.errors.age}</p>

        <input
          type="text"
          placeholder="Father Name"
          name="fatherName"
          onChange={formik.handleChange}
          value={formik.values.fatherName}
        />

        <p className="error">{formik.errors.fatherName}</p>

        <input
          type="text"
          placeholder="Mother Name"
          name="motherName"
          onChange={formik.handleChange}
          value={formik.values.motherName}
        />

        <p className="error">{formik.errors.motherName}</p>

        <textarea
          placeholder="Address"
          name="address"
          onChange={formik.handleChange}
          value={formik.values.address}
        />

        <p className="error">{formik.errors.address}</p>

        <input
          type="text"
          placeholder="Phone"
          name="phone"
          onChange={formik.handleChange}
          value={formik.values.phone}
        />

        <p className="error">{formik.errors.phone}</p>

        <select
          name="transportation"
          onChange={formik.handleChange}
          value={formik.values.transportation}
        >
          <option value="">Transportation</option>

          <option value="Yes">Yes</option>

          <option value="No">No</option>
        </select>

        <p className="error">{formik.errors.transportation}</p>

        {formik.values.transportation === "Yes" && (
          <>
            <input
              type="text"
              placeholder="Bus Point"
              name="busPoint"
              onChange={formik.handleChange}
              value={formik.values.busPoint}
            />

            <p className="error">{formik.errors.busPoint}</p>

            <input
              type="text"
              placeholder="Bus Number"
              name="busNumber"
              onChange={formik.handleChange}
              value={formik.values.busNumber}
            />

            <p className="error">{formik.errors.busNumber}</p>
          </>
        )}

        <input
          type="text"
          placeholder="Class"
          name="studentClass"
          onChange={formik.handleChange}
          value={formik.values.studentClass}
        />

        <p className="error">{formik.errors.studentClass}</p>

        <input
          type="text"
          placeholder="Division"
          name="division"
          onChange={formik.handleChange}
          value={formik.values.division}
        />

        <p className="error">{formik.errors.division}</p>

        <button type="submit" className="btn btn-primary">
          Update
        </button>
      </form>
    </div>
  );
};

export default EditStudents;
