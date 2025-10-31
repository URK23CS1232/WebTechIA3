import React, { useEffect, useState } from "react";
import axios from "axios";

const Enrollments = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return alert("Please login first.");

        const res = await axios.get("http://localhost:5000/students", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setStudents(res.data);
      } catch (error) {
        alert(error.response?.data?.message || "Failed to fetch enrollments");
      }
    };
    fetchStudents();
  }, []);

  return (
    <div style={{ maxWidth: "700px", margin: "50px auto", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ color: "#2c3e50" }}>Enrollments</h2>
      {students.length === 0 ? (
        <p>No enrollments yet.</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#2c3e50", color: "#fff" }}>
              <th style={{ padding: "10px" }}>Name</th>
              <th style={{ padding: "10px" }}>Email</th>
              <th style={{ padding: "10px" }}>Course</th>
              <th style={{ padding: "10px" }}>Enrolled At</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s._id} style={{ borderBottom: "1px solid #ccc" }}>
                <td style={{ padding: "10px" }}>{s.name}</td>
                <td style={{ padding: "10px" }}>{s.email}</td>
                <td style={{ padding: "10px" }}>{s.course}</td>
                <td style={{ padding: "10px" }}>{new Date(s.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Enrollments;
