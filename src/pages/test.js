"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import api from "@/lib/services/axios";

export default function EmployeeList({ departmentId }) {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEmployees = async () => {
      setLoading(true);
      try {
        const res = await api.get(
          `https://uneversible-hypsometrically-hoyt.ngrok-free.dev/api/departments`,
          //   { params: { department: "6985f968efa695540a7a4376" } },
        );
        console.log("API response:", res.data);
        setEmployees(res.data.data || res.data); // handle both JSON structures
      } catch (err) {
        console.error(
          "Failed to load employees",
          err.response?.data || err.message,
        );
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, [departmentId]);

  if (loading) return <p>Loading employees...</p>;
  if (error) return <p>Error loading employees</p>;

  return <>{null}</>;
}
