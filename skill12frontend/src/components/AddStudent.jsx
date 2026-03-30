import React, { useState, useEffect } from "react";
import axios from "axios";

function AddStudent({ fetchStudents, selected, setSelected }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: ""
  });

  useEffect(() => {
    if (selected) {
      setForm({
        name: selected.name,
        email: selected.email,
        course: selected.course
      });
    }
  }, [selected]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.course) {
      alert("Please fill all fields");
      return;
    }

    try {
      if (selected) {
        await axios.put(`http://localhost:8080/students/${selected.id}`, form);
        setSelected(null);
      } else {
        await axios.post("http://localhost:8080/students", form);
      }

      setForm({ name: "", email: "", course: "" });
      fetchStudents();
    } catch (error) {
      console.error("Error saving student:", error);
    }
  };

  return (
    <div className="form-card">
      <h2>{selected ? "Update Student" : "Add Student"}</h2>

      <form onSubmit={handleSubmit} className="student-form">
        <input
          type="text"
          name="name"
          placeholder="Enter student name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Enter student email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="course"
          placeholder="Enter course"
          value={form.course}
          onChange={handleChange}
        />

        <div className="form-buttons">
          <button type="submit" className="btn primary-btn">
            {selected ? "Update Student" : "Add Student"}
          </button>

          {selected && (
            <button
              type="button"
              className="btn cancel-btn"
              onClick={() => {
                setSelected(null);
                setForm({ name: "", email: "", course: "" });
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default AddStudent;