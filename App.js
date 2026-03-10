// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;

















import React, { useState, useEffect } from "react";
import StudentTable from "./StudentTable";
import StudentForm from "./StudentForm";
import * as XLSX from "xlsx";

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingStudent, setEditingStudent] = useState(null);

  // Simulated loading
  useEffect(() => {
    setTimeout(() => {
      setStudents([
        { id: 1, name: "Alice", email: "alice@example.com", age: 20 },
        { id: 2, name: "Bob", email: "bob@example.com", age: 22 },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const addStudent = (student) => {
    setStudents([...students, { ...student, id: Date.now() }]);
  };

  const updateStudent = (updated) => {
    setStudents(students.map((s) => (s.id === updated.id ? updated : s)));
    setEditingStudent(null);
  };

  const deleteStudent = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(students);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");
    XLSX.writeFile(workbook, "students.xlsx");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Students Table</h1>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <StudentForm
            addStudent={addStudent}
            updateStudent={updateStudent}
            editingStudent={editingStudent}
          />
          <StudentTable
            students={students}
            onEdit={setEditingStudent}
            onDelete={deleteStudent}
          />
          <button onClick={downloadExcel}>Download Excel</button>
        </>
      )}
    </div>
  );
}

export default App;