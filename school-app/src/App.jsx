

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Nav from "./components/nav";
import AdminNav from "./components/adminnav";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import Home from "./components/home";
import AdminSignup from "./components/adminSignup";
import AdminSignin from "./components/adminSignin";
import AdminHome from "./components/adminHome";
import AdminStudents from "./components/adminStudents";
import AttendanceTable from "./components/attendanceTable";
import AddStudents from "./components/adminAddStudents";
import AdminStudentsDetails from "./components/adminStudentsDetails";

import EditStudents from "./components/adminEditStudents";
import AddMarks from "./components/addMarks";
import ClassMarklist from "./components/classMarklist";
import StudentMarks from "./components/studentMarks";
import ParentLogin from "./components/parentLogin";
import Contacts from "./components/contacts";
import Footer from "./components/footer";
import PageNotFound from "./components/pageNotFound";
import UserStudentsDetails from "./components/userStudentDetails";
import AdminProtectedRoute from "./components/adminProtectedRoute";

const Layout = () => {
  const location = useLocation();

  const isAdmin =
   
    location.pathname === "/admin"||
     location.pathname === "/adminStudents"||
      location.pathname === "/attendanceTable"||
       location.pathname === "/addStudents"||
       location.pathname.includes("/studentsDtls/")||
        location.pathname.includes("/editStudents/")||
        location.pathname.includes("/addMarks")||
        location.pathname.includes("/classMarklist")
       
  return (
    <>
    
      {isAdmin ? (
  <>
    <Nav />
    <AdminNav />
  </>
) : (
  <Nav />
)}

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/Asignup" element={<AdminSignup />} />

        <Route path="/Asignin" element={<AdminSignin />} />

        <Route path="/admin" element={<AdminProtectedRoute><AdminHome /></AdminProtectedRoute>} />
        <Route path="/adminStudents" element={<AdminProtectedRoute><AdminStudents /></AdminProtectedRoute>} />
        <Route path="/attendanceTable" element={<AdminProtectedRoute><AttendanceTable /></AdminProtectedRoute>} />
          <Route path="/addStudents" element={<AdminProtectedRoute><AddStudents /></AdminProtectedRoute>} />
          <Route path='/studentsDtls/:id' element={<AdminProtectedRoute><AdminStudentsDetails/></AdminProtectedRoute>}/>
          <Route path='/userStudentDtls/:id' element={<UserStudentsDetails/>}/>
            <Route path='/editStudents/:id' element={<AdminProtectedRoute><EditStudents/></AdminProtectedRoute>}/>
            <Route path='/addMarks' element={<AdminProtectedRoute><AddMarks/></AdminProtectedRoute>}/>
             <Route path='/classMarklist' element={<AdminProtectedRoute><ClassMarklist/></AdminProtectedRoute>}/>
             <Route path="/studentMarks/:exam/:id" element={<StudentMarks />} />
             <Route path="/parentLogin" element={<ParentLogin/>} />
              <Route path="/contacts" element={<Contacts/>} />
               <Route path="*" element={<PageNotFound/>} />

      </Routes>
    {!isAdmin?(<Footer/>):null}
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
};

export default App;
