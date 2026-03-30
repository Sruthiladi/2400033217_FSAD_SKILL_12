import React, { useEffect, useState } from "react";
import axios from "axios";
import AddStudent from "./AddStudent";

function StudentList() {
  const [students, setStudents] = useState([]);
  const [selected, setSelected] = useState(null);

  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:8080/students");
      setStudents(res.data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const deleteStudent = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/students/${id}`);
      fetchStudents();
    } catch (error) {
      console.error("Error deleting student:", error);
    }
  };

  return (
    <div className="student-page">
      <h1 className="main-title">Student Management System</h1>

      <AddStudent
        fetchStudents={fetchStudents}
        selected={selected}
        setSelected={setSelected}
      />

      <div className="table-card">
        <h2>Student Records</h2>

        {students.length === 0 ? (
          <p className="empty-text">No students found.</p>
        ) : (
          <table className="student-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
  {students.map((s) => (
    <tr key={s.id}>
      <td data-label="ID">{s.id}</td>
      <td data-label="Name">{s.name}</td>
      <td data-label="Email">{s.email}</td>
      <td data-label="Course">{s.course}</td>
      <td data-label="Actions">
        <button
          className="btn edit-btn"
          onClick={() => setSelected(s)}
        >
          Edit
        </button>
        <button
          className="btn delete-btn"
          onClick={() => deleteStudent(s.id)}
        >
          Delete
        </button>
      </td>
    </tr>
  ))}
</tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default StudentList;