import { MockEmployee } from "@/Data/MockEmployee";
import React, { useState, useEffect } from "react";

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const mockData = MockEmployee;
  useEffect(
    function () {
      try {
        setDepartments(mockData);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    },
    [mockData],
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="departments-container">
      <h1>Departments</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {departments.map((dept) => (
            <tr key={dept.id}>
              <td>{dept.id}</td>
              <td>{dept.name}</td>
              <td>{dept.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
