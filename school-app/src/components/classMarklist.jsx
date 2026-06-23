


import { useSelector } from "react-redux";
import './classMarklist.css'
const ClassMarklist = () => {
  const marks = useSelector((state) => state.marks.marks || []);
const sortedMarks = [...marks].sort(
  (a, b) => Number(a.studentId) - Number(b.studentId)
);
  return (
    <div className="marklist-page">

      <h2 className="page-title">ASSESSMENT - 1</h2>

      <div className="mark-grid">

        {sortedMarks.map((item, index) => (
          <div className="mark-card" key={index}>

            <h4 className="student-name">
              {item.studentName}
            </h4>

            <div className="mark-info">
              <p><b>Subject:</b> {item.subject}</p>
              <p><b>Mark:</b> {item.totalMark}</p>
              <p><b>Grade:</b> {item.grade}</p>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
};

export default ClassMarklist;