import "./nav.css";
import { Link } from "react-router-dom";
import logo from "../assets/images/logo4.png";
import { useSelector, useDispatch } from "react-redux";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { UsignOut } from "../redux/authSlice";
const Nav = () => {
  const parent = useSelector((state) => state.auth.user);
  console.log("parent",parent)
  // const studentId = parent?.studentId || null
  const dispatch = useDispatch();
  const navigate=useNavigate()

  const handleLogout = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to sign out",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#1976d2",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Sign Out",
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(UsignOut());

        Swal.fire({
          icon: "success",
          title: "Signed Out",
          timer: 1500,
          showConfirmButton: false,
        });
        navigate('/')
      }
    });
  };
  return (
    <nav className="navbar navbar-expand-lg bg-light">
      <div className="container-fluid nav-wrap">
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="nav-logo">
          <img className="logo" src={logo} alt="logo" />
        </div>

        <div className="collapse navbar-collapse" id="navbarNav">
          <div className="navbar-nav ms-auto nav-item-wrap">
            <Link to="/" className="nav-link nav-item">
              Home
            </Link>

             {
  parent?.id&&  (
    <Link
      to={`/userStudentDtls/${parent.id}`}
      className='nav-link nav-item'
    >
      {parent.studentName}
    </Link>
  )
}
            {/* <Link to='/events' className='nav-link nav-item'>
              Events
            </Link> */}

            <Link to="/contacts" className="nav-link nav-item">
              Contact
            </Link>
             <Link to="/contacts" className="nav-link nav-item">
              Change
            </Link>


            {parent ? (
              <button
                className="nav-link nav-item logout-btn"
                onClick={handleLogout}
                type="button"
              >
                SignOut
              </button>
            ) : (
              <Link to="/parentLogin" className="nav-link nav-item">
                SignIn
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
