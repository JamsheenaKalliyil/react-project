// import { useSelector, useDispatch } from "react-redux";
// import "./attendanceTable.css";
// import { markAttendance } from "../redux/attendanceSlice";
// import Swal from "sweetalert2";
// import { useState } from "react";

// const AttendanceTable = () => {

//   const students = useSelector(
//     (state) => state.students.students
//   );
//    const attendance = useSelector(
//   (state) => state.attendance.attendance
// );
//   const dispatch = useDispatch();

//   const [selectedDate, setSelectedDate] =
//     useState("");

//   const handleAttendance = ( admissionNo, status ) => {
//     const existingAttendance = attendance.find( (item) => item.admissionNo === admissionNo && item.date === selectedDate );

//      if (existingAttendance) {
//          Swal.fire({ title: "Change Attendance?",
//              text: `Already marked as ${existingAttendance.status}`,
//               icon: "warning",
//               showCancelButton: true,
//               confirmButtonText: "Yes, Change" })
//               .then((result) => { if (result.isConfirmed)
//                  { dispatch( markAttendance({ studentId: id,
//                     date: selectedDate,
//                      status: status }) );
//                     } });
//                 }  else { dispatch( markAttendance({ studentId: id,
//                      date: selectedDate,

//                      status: status }) );
//                     } };

//   return (
//     <div className="attendance-wrap">

//       <h2 className="attendance-heading">
//         Attendance Register
//       </h2>

//       <div className="date-wrap">

//         <label>Select Date :</label>

//         <input
//           type="date"
//           className="date-input"
//           onChange={(e) =>
//             setSelectedDate(e.target.value)
//           }
//         />

//       </div>

//       <table className="attendance-table">

//         <thead>

//           <tr>
//             <th>Roll No</th>
//             <th>Name</th>
//             <th>Admission No</th>
//             <th>Present</th>
//             <th>Absent</th>
//           </tr>

//         </thead>

//         <tbody>

//           {students.map((item, index) => (

//             <tr key={item.id}>

//               <td>{index + 1}</td>

//               <td>{item.name}</td>

//               <td>{item.admissionNo}</td>

//               <td>

//                 <input
//                   type="radio"
//                   name={`attendance-${item.id}`}
//                   onChange={() =>
//                     handleAttendance(
//                       item.admissionNo,
//                       "present"
//                     )
//                   }
//                 />

//               </td>

//               <td>

//                 <input
//                   type="radio"
//                   name={`attendance-${item.id}`}
//                   onChange={() =>
//                     handleAttendance(
//                       item.admissionNo,
//                       "absent"
//                     )
//                   }
//                 />

//               </td>

//             </tr>

//           ))}

//         </tbody>

//       </table>

//     </div>
//   );
// };

// export default AttendanceTable

import { useSelector, useDispatch } from "react-redux";
import "./attendanceTable.css";
import { markAttendance } from "../redux/attendanceSlice";
import { useState } from "react";
import Swal from "sweetalert2";
const AttendanceTable = () => {
  const students = useSelector((state) => state.students.students);

  const attendance = useSelector((state) => state.attendance.attendance);

  const dispatch = useDispatch();

  const [selectedDate, setSelectedDate] = useState("");

  const [attendanceData, setAttendanceData] = useState({});

  // select attendance before submit
  const handleAttendance = (admissionNo, status) => {
    setAttendanceData({
      ...attendanceData,
      [admissionNo]: status,
    });
  };

  // submit attendance
  const handleSubmit = () => {
    if (Object.keys(attendanceData).length < students.length) {
      Swal.fire({
        icon: "warning",
        title: "Mark All Students",
        text: "Please mark attendance for all students",
      });
      return;
    }
    Object.keys(attendanceData).forEach((admissionNo) => {
      dispatch(
        markAttendance({
          admissionNo: admissionNo,
          date: selectedDate,
          status: attendanceData[admissionNo],
        }),
      );
    });
  };

  return (
    <div className="attendance-wrap">
      <h2 className="attendance-heading">Attendance Register</h2>

      <div className="date-wrap">
        <label>Select Date :</label>

        <input
          type="date"
          className="date-input"
          onChange={(e) => {
            setSelectedDate(e.target.value);

            setAttendanceData({});
          }}
        />
      </div>

      <table className="attendance-table">
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Admission No</th>
            <th>Present</th>
            <th>Absent</th>
          </tr>
        </thead>

        <tbody>
          {students.map((item, index) => {
            const alreadyMarked = attendance.find(
              (data) =>
                data.admissionNo == item.admissionNo &&
                data.date == selectedDate,
            );

            return (
              <tr key={item.id}>
                <td>{index + 1}</td>

                <td>{item.name}</td>

                <td>{item.admissionNo}</td>

                <td>
                  <input
                    type="radio"
                    name={`attendance-${item.id}`}
                    disabled={alreadyMarked}
                    checked={
                      attendanceData[item.admissionNo] === "present" ||
                      attendance.some(
                        (data) =>
                          data.admissionNo == item.admissionNo &&
                          data.date == selectedDate &&
                          data.status == "present",
                      )
                    }
                    onChange={() =>
                      handleAttendance(item.admissionNo, "present")
                    }
                  />
                </td>

                <td>
                  <input
                    type="radio"
                    name={`attendance-${item.id}`}
                    disabled={alreadyMarked}
                    checked={
                      attendanceData[item.admissionNo] === "absent" ||
                      attendance.some(
                        (data) =>
                          data.admissionNo == item.admissionNo &&
                          data.date == selectedDate &&
                          data.status == "absent",
                      )
                    }
                    onChange={() =>
                      handleAttendance(item.admissionNo, "absent")
                    }
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <button className="btn btn-success mt-4" onClick={handleSubmit}>
        Submit Attendance
      </button>
    </div>
  );
};

export default AttendanceTable;
