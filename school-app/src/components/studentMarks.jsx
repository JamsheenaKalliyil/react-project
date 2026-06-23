

import './studentMarks.css'
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

const StudentMarks = () => {
  const marks = useSelector((state) => state.marks.marks || []);
  const { exam, id } = useParams();

  const studentData = marks.filter(
    (item) => item.exam == exam && item.studentId == id
  ) 

   const studentName = studentData[0]?.studentName || "Student";
   
     if (studentData.length === 0) {
  return (
    <div className="report-card">
        <h2>{exam}</h2>
      
      <h2 style={{margin:"150px",color:"red"}}>No data available</h2>
    </div>
  );
}
 

  // GRAND TOTAL
  const grandTotal = studentData.reduce(
    (sum, item) => sum + Number(item.totalMark),
    0
  );

  const grandMax = studentData.reduce(
    (sum, item) => sum + Number(item.totalMaxMark),
    0
  );

  const percentage = grandMax
    ? ((grandTotal / grandMax) * 100).toFixed(2)
    : 0;

  const getFinalGrade = (p) => {
    if (p >= 90) return "A+";
    if (p >= 80) return "A";
    if (p >= 70) return "B+";
    if (p >= 60) return "B";
    if (p >= 50) return "C";
    return "F";
  };

  return (
    <div className="report-card">

      <h2>{exam}</h2>
      <h3>{studentName}</h3>

      {/* TABLE */}
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Subject</th>
            <th>Written</th>
            <th>CE</th>
            <th>Total</th>
            <th>Max</th>
            <th>Grade</th>
            <th>Remark</th>
          </tr>
        </thead>

        <tbody>

   

    {studentData.map((item, i) => (
      <tr key={i}>
        <td>{item.subject}</td>

        <td>
          {item.writtenMark}/{item.writtenMaxMark}
        </td>

        <td>
          {item.ceMark}/{item.ceMaxMark}
        </td>

        <td>{item.totalMark}</td>
        <td>{item.totalMaxMark}</td>
        <td>{item.grade}</td>
        <td>{item.teacherRemark}</td>
      </tr>
    )

  )}

</tbody>
      </table>

      {/* SUMMARY */}
      <div style={{ marginTop: "20px" }}>
        <h3>Grand Total: {grandTotal} / {grandMax}</h3>
        <h3>Percentage: {percentage}%</h3>
        <h3>Final Grade: {getFinalGrade(percentage)}</h3>
      </div>

    </div>
  );
};

export default StudentMarks;