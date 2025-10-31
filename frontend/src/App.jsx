import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Courses from "./pages/Courses.jsx";
import Enrollments from "./pages/Enrollments.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";

function App() {
  const linkStyle = {
    color: "white",
    textDecoration: "none",
    padding: "5px 10px",
    borderRadius: "5px"
  };

  const activeStyle = {
    backgroundColor: "#61dafb",
    color: "#282c34"
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      <nav style={{
        padding: "10px",
        background: "#282c34",
        display: "flex",
        gap: "15px"
      }}>
        <NavLink to="/" style={({ isActive }) => isActive ? { ...linkStyle, ...activeStyle } : linkStyle}>Home</NavLink>
        <NavLink to="/courses" style={({ isActive }) => isActive ? { ...linkStyle, ...activeStyle } : linkStyle}>Courses</NavLink>
        <NavLink to="/enrollments" style={({ isActive }) => isActive ? { ...linkStyle, ...activeStyle } : linkStyle}>Enrollments</NavLink>
        <NavLink to="/login" style={({ isActive }) => isActive ? { ...linkStyle, ...activeStyle } : linkStyle}>Login</NavLink>
        <NavLink to="/register" style={({ isActive }) => isActive ? { ...linkStyle, ...activeStyle } : linkStyle}>Register</NavLink>
      </nav>

      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/enrollments" element={<Enrollments />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
