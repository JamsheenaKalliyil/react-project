import "./adminNav.css";
import { Link } from "react-router-dom";
import { AsignOut } from "../redux/authSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const AdminNav = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You will be signed out",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Logout",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(AsignOut());

        Swal.fire({
          title: "Logged Out",
          text: "Successfully signed out",
          icon: "success",
        });

        navigate("/Asignin");
      }
    });
  };

  return (
    <div className="sidebar">
      <h3 className="sidebar-title">Admin Panel</h3>

      <Link to="/admin" className="sidebar-link">Home</Link>
      <Link to="/adminStudents" className="sidebar-link">Students</Link>
      <Link to="/attendanceTable" className="sidebar-link">Attendance</Link>
      <Link to="/addMarks" className="sidebar-link">AddMarks</Link>
      <Link to="/classMarklist" className="sidebar-link">Marklist</Link>

      <button className="logout-btn" onClick={handleLogout}>
        Signout
      </button>
    </div>
  );
};

export default AdminNav;