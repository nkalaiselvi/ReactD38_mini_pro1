import { useState } from "react";
import { useNavigate } from "react-router-dom";

function addStudent({ addStudent }) {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const newStudent = {
      name: name,
      course: course,
    };

    addStudent(newStudent);

    setName("");
    setCourse("");

    alert("Student Added Successfully!");

    navigate("/students");
  };

  return (
    <div className="page">
      <h1>Add Student</h1>

      <form onSubmit={handleSubmit} className="student-form">
        <label>Student Name</label>

        <input
          type="text"
          placeholder="Enter student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Course</label>

        <input
          type="text"
          placeholder="Enter course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          required
        />

        <button type="submit">Add Student</button>
      </form>
    </div>
  );
}

export default addStudent;