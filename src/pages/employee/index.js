import { MockEmployee } from "@/Data/MockEmployee";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import Table from "../../../components/EmployeeComponents/Table";
import Loading from "../../../components/EmployeeComponents/Loading";

export default function Employees() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    const fetchEmployees = () => {
      try {
        setLoading(true);
        setError(null);
        const mockData = MockEmployee;

        setTimeout(() => {
          setEmployees(mockData);
          setLoading(false);
        }, 500);
      } catch (err) {
        setError("Something went wrong");
        setLoading(false);
      } finally {
        setLoading(false);
      }
    };
    fetchEmployees();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Employees</h1>
        <Link
          href="/employee/create"
          className="rounded-md bg-primary px-4 py-2 text-white"
        >
          + Add Employee
        </Link>
      </div>

      <Loading loading={loading} />

      {error && (
        <div className="rounded-lg border border-red-300 bg-red-50 p-6 text-center text-red-600">
          {error}
        </div>
      )}

      {!loading && !error && employees.length === 0 && (
        <div className="rounded-lg border p-6 text-center text-muted">
          No employees found
        </div>
      )}
      <Table
        loading={loading}
        error={error}
        employees={employees}
        setEmployees={setEmployees}
      />
    </div>
  );
}
