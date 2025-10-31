import React from "react";

const Home = () => {
  return (
    <div style={{ textAlign: "center", padding: "50px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ color: "#2c3e50" }}>🎓 Student Enrollment Portal</h1>
      <p style={{ fontSize: "18px", marginTop: "20px", color: "#555" }}>
        Welcome! Use the navigation bar to:
      </p>
      <ul style={{ listStyle: "none", fontSize: "16px", marginTop: "20px", lineHeight: "2" }}>
        <li>📚 View <strong>Courses</strong></li>
        <li>📝 Check your <strong>Enrollments</strong></li>
        <li>🔑 <strong>Login</strong> or <strong>Register</strong> to manage your account</li>
      </ul>
      <div style={{ marginTop: "40px", fontStyle: "italic", color: "#777" }}>
        Get started by registering or logging in to enroll in courses.
      </div>
    </div>
  );
};

export default Home;
