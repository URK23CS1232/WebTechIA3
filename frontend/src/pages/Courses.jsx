import React, { useState } from "react";
import axios from "axios";

const Courses = () => {
  const [courses] = useState(["Mathematics", "Physics", "Chemistry", "Biology", "Computer Science"]);
  const [student, setStudent] = useState({ name: "", email: "", course: "" });

  const handleChange = (e) => setStudent({ ...student, [e.target.name]: e.target.value });

  const handleEnroll = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      if (!token) return alert("Please login first.");

      const res = await axios.post("http://localhost:5000/students", student, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert(`Enrolled successfully in ${res.data.course}!`);
      setStudent({ name: "", email: "", course: "" });
    } catch (error) {
      alert(error.response?.data?.message || "Enrollment failed");
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "50px auto", fontFamily: "Arial, sans-serif", padding: "20px" }}>
      <h2 style={{ color: "#2c3e50" }}>Available Courses</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {courses.map((c, i) => <li key={i} style={{ margin: "5px 0", fontWeight: "bold" }}>📘 {c}</li>)}
      </ul>

      <h3 style={{ marginTop: "30px", color: "#2c3e50" }}>Enroll in a Course</h3>
      <form onSubmit={handleEnroll} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input type="text" name="name" placeholder="Name" value={student.name} onChange={handleChange} required style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }} />
        <input type="email" name="email" placeholder="Email" value={student.email} onChange={handleChange} required style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }} />
        <select name="course" value={student.course} onChange={handleChange} required style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}>
          <option value="">Select a course</option>
          {courses.map((c, i) => <option key={i} value={c}>{c}</option>)}
        </select>
        <button type="submit" style={{ padding: "10px", background: "#2c3e50", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }}>Enroll</button>
      </form>
    </div>
  );
};

export default Courses;
