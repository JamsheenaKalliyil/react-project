

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addMark } from "../redux/markSlice";
import Swal from "sweetalert2";
import './addMarks.css'
const AddMarks = () => {

  const dispatch = useDispatch();

  const students = useSelector(
    (state) => state.students.students
  );

  const [formData, setFormData] = useState({
    studentId: "",
    studentName: "",

    exam: "",
    subject: "",

    writtenMark: "",
    writtenMaxMark: "",

    ceMark: "",
    ceMaxMark: "",

    totalMark: "",
    totalMaxMark: "",

    grade: "",
    assignment: "",
    teacherRemark: "",
  });

  const handleChange = (e) => {

    // student selection

    if (e.target.name === "studentId") {

      const selectedStudent = students.find(
        (student) =>
          student.id === Number(e.target.value)
      );

      setFormData({
        ...formData,
        studentId: e.target.value,
        studentName: selectedStudent.name,
      });

      return;
    }

    const updatedData = {
      ...formData,
      [e.target.name]: e.target.value,
    };

    // calculations

    const writtenMark = Number(
      updatedData.writtenMark || 0
    );

    const writtenMaxMark = Number(
      updatedData.writtenMaxMark || 0
    );

    const ceMark = Number(
      updatedData.ceMark || 0
    );

    const ceMaxMark = Number(
      updatedData.ceMaxMark || 0
    );

    updatedData.totalMark =
      writtenMark + ceMark;

    updatedData.totalMaxMark =
      writtenMaxMark + ceMaxMark;

    // percentage

    const percentage =
      updatedData.totalMaxMark > 0
        ? (
            updatedData.totalMark /
            updatedData.totalMaxMark
          ) * 100
        : 0;

    // grade

    if (percentage >= 90) {
      updatedData.grade = "A+";
    }
    else if (percentage >= 80) {
      updatedData.grade = "A";
    }
    else if (percentage >= 70) {
      updatedData.grade = "B";
    }
    else if (percentage >= 60) {
      updatedData.grade = "C";
    }
    else {
      updatedData.grade = "D";
    }

    setFormData(updatedData);
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    const emptyField = Object.values(
      formData
    ).some((value) => value === "");

    if (emptyField) {

      Swal.fire({
        icon: "error",
        title: "Missing Fields",
        text: "Please fill all fields",
      });

      return;
    }

    dispatch(addMark(formData));

    Swal.fire({
      icon: "success",
      title: "Added",
      text: "Mark added successfully",
    });

    setFormData({
      studentId: "",
      studentName: "",

      exam: "",
      subject: "",

      writtenMark: "",
      writtenMaxMark: "",

      ceMark: "",
      ceMaxMark: "",

      totalMark: "",
      totalMaxMark: "",

      grade: "",
      assignment: "",
      teacherRemark: "",
    });
  };

  return (

    <div className="exam-result-wrap">

      <form onSubmit={handleSubmit}>

        {/* Student */}

        <select
          name="studentId"
          value={formData.studentId}
          onChange={handleChange}
        >
          <option value="">
            Select Student
          </option>

          {
            students.map((student) => (

              <option
                key={student.id}
                value={student.id}
              >
                {student.name}
              </option>
            ))
          }

        </select>

        {/* Exam */}

        <select
          name="exam"
          value={formData.exam}
          onChange={handleChange}
        >
          <option value="">
            Select Exam
          </option>

          <option>
            ASSESMENT TEST-1
          </option>

          <option>
            ASSESMENT TEST-2
          </option>

          <option>
            ASSESMENT TEST-3
          </option>

          <option>
            ASSESMENT TEST-4
          </option>

        </select>

        {/* Subject */}

        <select
          name="subject"
          value={formData.subject}
          onChange={handleChange}
        >
          <option value="">
            Select Subject
          </option>

          <option>Malayalam</option>
          <option>English</option>
          <option>Hindi</option>
          <option>Arabic</option>
          <option>Mathematics</option>
          <option>IT</option>
          <option>EVS</option>

        </select>

        {/* Written Mark */}

        <input
          type="number"
          name="writtenMark"
          placeholder="Written Mark"
          value={formData.writtenMark}
          onChange={handleChange}
        />

        {/* Written Max Mark */}

        <input
          type="number"
          name="writtenMaxMark"
          placeholder="Written Max Mark"
          value={formData.writtenMaxMark}
          onChange={handleChange}
        />

        {/* CE Mark */}

        <input
          type="number"
          name="ceMark"
          placeholder="CE Mark"
          value={formData.ceMark}
          onChange={handleChange}
        />

        {/* CE Max Mark */}

        <input
          type="number"
          name="ceMaxMark"
          placeholder="CE Max Mark"
          value={formData.ceMaxMark}
          onChange={handleChange}
        />

        {/* Assignment */}

        <select
          name="assignment"
          value={formData.assignment}
          onChange={handleChange}
        >
          <option value="">
            Assignment Status
          </option>

          <option>
            Very Good
          </option>

          <option>
            Good
          </option>

          <option>
            Need Improvement
          </option>

          <option>
            Not Submitted
          </option>

        </select>

        {/* Total Mark */}

        <input
          type="number"
          name="totalMark"
          value={formData.totalMark}
          readOnly
        />

        {/* Total Max Mark */}

        <input
          type="number"
          name="totalMaxMark"
          value={formData.totalMaxMark}
          readOnly
        />

        {/* Grade */}

        <input
          type="text"
          name="grade"
          value={formData.grade}
          readOnly
        />

        {/* Teacher Remark */}

        <textarea
          name="teacherRemark"
          placeholder="Teacher Remark"
          value={formData.teacherRemark}
          onChange={handleChange}
        />

        <button type="submit">
          Add Mark
        </button>

      </form>

    </div>
  );
};

export default AddMarks;

