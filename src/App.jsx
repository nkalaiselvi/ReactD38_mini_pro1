import { useState } from "react";
import { Link, Route, Routes } from "react-router-dom";

import About from "./components/about";
import AddStudent from "./components/addstudent";
import Home from "./components/home";
import Students from "./components/students";

function App() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "John",
      course: "B.Sc Computer Science",
    },
    {
      id: 2,
      name: "Priya",
      course: "BCA",
    },
    {
      id: 3,
      name: "Rahul",
      course: "B.Tech",
    },
  ]);

  const addStudent = (student) => {
    setStudents((previousStudents) => [
      ...previousStudents,
      {
        id: previousStudents.length + 1,
        name: student.name,
        course: student.course,
      },
    ]);
  };

  return (
    <>
      <nav className="navbar">
        <h2>Student App</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/students">Students</Link>
          <Link to="/add-student">Add Student</Link>
          <Link to="/about">About</Link>
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/students"
            element={<Students students={students} />}
          />

          <Route
            path="/add-student"
            element={<AddStudent addStudent={addStudent} />}
          />

          <Route path="/about" element={<About />} />

          <Route
            path="*"
            element={
              <div>
                <h1>404 - Page Not Found</h1>
                <Link to="/">Go Home</Link>
              </div>
            }
          />
        </Routes>
      </div>
    </>
  );
}

export default App;