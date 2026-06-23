import {
  useSelector,
  useDispatch
} from "react-redux";

import {
  removeStudent
} from "../redux/studentSlice";

import {
  useParams,
  useNavigate,
  Link
} from "react-router-dom";

import Swal from "sweetalert2";

import "./adminStudentsDetails.css";


import { useState } from "react";
const AdminStudentsDetails = () => {

  const { id } = useParams();

  const navigate = useNavigate();

  const dispatch = useDispatch();
  const currentMonth = new Date()
  .toISOString()
  .slice(0, 7);
const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const students = useSelector(
    (state) => state.students.students
  );
  const attendance = useSelector(
  (state) => state.attendance.attendance
);
 const student = students.find(
    (item) => item.id == id
  );
const studentAttendance =
  attendance.filter(
    (item) =>
      item.admissionNo ===
      student.admissionNo
  );
// group by month
const groupedByMonth = studentAttendance.reduce((acc, item) => {
  const month = item.date.slice(0, 7); // "2026-05"

  if (!acc[month]) acc[month] = [];
  acc[month].push(item);

  return acc;
}, {});

const monthData = groupedByMonth[selectedMonth] || [];

const totalWorkingDays = monthData.length;

const presentDays = monthData.filter(
  (i) => i.status === "present"
).length;

const absentDays = monthData.filter(
  (i) => i.status === "absent"
).length;

const absentDates = monthData
  .filter((i) => i.status === "absent")
  .map((i) => i.date);
console.log("student attendance",attendance)
 

  const handleRemove = () => {

    Swal.fire({
      title: "Remove Student?",
      text:
        "This student will be deleted",
      icon: "warning",
       width: "400px",
      showCancelButton: true,
      confirmButtonText: "Remove"
    })

    .then((result) => {

      if(result.isConfirmed){

        dispatch(
          removeStudent(student.id)
        );

        navigate("/adminStudents");

      }

    });

  };




return (

  <div className="details-wrap">

    <div className="details-card">

      {/* PROFILE SECTION */}

      <div className="profile-section">

        <div className="profile-image">

          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="student"
          />

        </div>

        <div className="profile-info">

          <h2>{student.name}</h2>

          <p>
            Admission No :
            {student.admissionNo}
          </p>

          <p>
            DOB :
            {student.dob}
          </p>

          <p>
            Age :
            {student.age}
          </p>

          <p>
            Class :
            {student.studentClass}
            -
            {student.division}
          </p>
<button className="topper">Toppers</button>
        </div>

      </div>

      {/* ADDRESS SECTION */}

      <div className="info-section">

        <h3>
          Address Details
        </h3>

        <div className="info-grid">

          <div>
            <span>Address</span>
            <p>{student.address}</p>
          </div>

          <div>
            <span>Place</span>
            <p>{student.place}</p>
          </div>

          <div>
            <span>State</span>
            <p>Kerala</p>
          </div>

          <div>
            <span>Phone</span>
            <p>{student.phone}</p>
          </div>

        </div>

      </div>

      {/* FAMILY SECTION */}

      <div className="info-section">

        <h3>
          Family Details
        </h3>

        <div className="info-grid">

          <div>
            <span>Father Name</span>
            <p>{student.fatherName}</p>
          </div>

          <div>
            <span>Mother Name</span>
            <p>{student.motherName}</p>
          </div>

          <div>
            <span>Gender</span>
            <p>{student.gender}</p>
          </div>

          <div>
            <span>Transportation</span>
            <p>{student.transportation}</p>
          </div>

        </div>

      </div>

      {/* BUS SECTION */}

      <div className="info-section">

        <h3>
          Bus Details
        </h3>

        <div className="info-grid">

          <div>
            <span>Bus Point</span>
            <p>{student.busPoint}</p>
          </div>

          <div>
            <span>Bus Number</span>
            <p>{student.busNumber}</p>
          </div>

        </div>

      </div>

      {/* ATTENDANCE */}

     

      <div className="attendance-container">

  <h2>Monthly Attendance</h2>

  {/* Month selector */}
  <div className="month-selector">
    <label>Select Month:</label>
    <select
      value={selectedMonth}
      onChange={(e) => setSelectedMonth(e.target.value)}
    >
      {Object.keys(groupedByMonth).map((month) => (
        <option key={month} value={month}>
          {month}
        </option>
      ))}
    </select>
  </div>

  {/* Summary cards */}
  <div className="attendance-cards">

    <div className="card total">
      <h4>Total Days</h4>
      <p>{totalWorkingDays}</p>
    </div>

    <div className="card present">
      <h4>Present</h4>
      <p>{presentDays}</p>
    </div>

    <div className="card absent">
      <h4>Absent</h4>
      <p>{absentDays}</p>
    </div>

  </div>

  {/* Absent dates */}
  <div className="absent-section">
    <h3>Absent Dates</h3>

    {absentDates.length === 0 ? (
      <p className="no-absent">Perfect attendance 🎉</p>
    ) : (
      <ul>
        {absentDates.map((date, i) => (
          <li key={i}>{date}</li>
        ))}
      </ul>
    )}
  </div>

</div>

      {/* MARK SECTION */}

      <div className="attendance-box">

        <h3>
          Marks
        </h3>

        <div className="attendance-stats">

  <Link to={`/studentMarks/TEST-1/${student.id}`}>
  <div className="mark-box">
    <h6>ASSESMENT-1</h6>
  </div>
</Link>

<Link to={`/studentMarks/TEST-2/${student.id}`}>
  <div className="mark-box">
    <h6>ASSESMENT-2</h6>
  </div>
</Link>

<Link to={`/studentMarks/TEST-3/${student.id}`}>
  <div className="mark-box">
    <h6>ASSESMENT-3</h6>
  </div>
</Link>

<Link to={`/studentMarks/TEST-4/${student.id}`}>
  <div className="mark-box">
    <h6>ASSESMENT-4</h6>
  </div>
</Link>

</div>

      </div>

      {/* BUTTONS */}

      <div className="details-btns">

        

        <Link
          to={`/editStudents/${student.id}`}
          className="btn btn-primary"
        >
          Edit
        </Link>

        <button
          className="btn btn-danger"
          onClick={handleRemove}
        >
          Remove
        </button>

      </div>

    </div>

  </div>

);


}
export default AdminStudentsDetails;