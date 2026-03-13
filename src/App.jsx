import { useState } from "react";
import React from "react";
import "./App.css";

function AvailabilityPanel({ availability }) {
  return (
    <p><b>Availability:</b> {availability ? "Available" : "Not Available"}</p>
  );
}

function EmployeeCard({ name, department, availability }) {
  return (
    <div style={{ border: "1px solid black", padding: "10px", margin: "10px", width: "250px" }}>
      <h3>{name}</h3>
      <p><b>Department:</b> {department}</p>
      <AvailabilityPanel availability={availability} />
    </div>
  );
}

export default function App() {
  const [employees] = useState([
    { id: 1, name: "Rahul", department: "CSE", availability: true },
    { id: 2, name: "Prasad", department: "ECE", availability: false },
    { id: 3, name: "Santhosh", department: "CSE", availability: false }
  ]);

  return (
    <div>
      <h1>Employee Information Viewer</h1>
      {employees.map((emp) => (
        <EmployeeCard
          key={emp.id}
          name={emp.name}
          department={emp.department}
          availability={emp.availability}
        />
      ))}
    </div>
  );
}