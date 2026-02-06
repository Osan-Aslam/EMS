"use client";
import { useState } from "react";

export default function EmployeeTable({ employees, departments }) {
  const [selectedDept, setSelectedDept] = useState("All");

  const filteredEmployees =
    selectedDept === "All"
      ? employees
      : employees.filter((e) => e.department === selectedDept);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-1">
      <section className="lg:col-span-2 rounded-xl bg-surface shadow-soft border border-default overflow-auto">
        <div className="border-b border-default px-6 py-4 flex justify-between items-center">
          <h2 className="font-medium text-default">Employees</h2>
          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="rounded-md border border-default bg-surface px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option className="rounded-md border-default" value="All">
              All Departments
            </option>
            {departments.map((dept) => (
              <option className="" key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        <table className="w-full text-sm">
          <thead className="bg-surface-muted text-muted">
            <tr>
              <th className="px-6 py-3 text-left">Name</th>
              <th className="px-6 py-3 text-left">Department</th>
              <th className="px-6 py-3 text-left">Position</th>
              <th className="px-6 py-3 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map((emp) => (
              <tr
                key={emp.id}
                className="border-t border-default hover:bg-surface-muted transition"
              >
                <td className="px-6 py-3 font-medium">{emp.name}</td>
                <td className="px-6 py-3">{emp.department}</td>
                <td className="px-6 py-3">{emp.position}</td>
                <td className="px-6 py-3">
                  <span className="inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-success">
                    {emp.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
