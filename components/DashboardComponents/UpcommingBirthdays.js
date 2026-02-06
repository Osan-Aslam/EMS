"use client";

import { useMemo } from "react";
import Card from "../Card";

export default function UpcomingBirthdays({ employees }) {
  const upcoming = useMemo(() => {
    const today = new Date();
    return employees.filter((emp) => {
      const bday = new Date(emp.birthday);
      const nextBday = new Date(
        today.getFullYear(),
        bday.getMonth(),
        bday.getDate(),
      );
      if (nextBday < today) nextBday.setFullYear(today.getFullYear() + 1);
      const daysLeft = Math.ceil((nextBday - today) / (1000 * 60 * 60 * 24));
      return daysLeft <= 30;
    });
  }, [employees]);

  // Helper to format date consistently
  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  };

  return (
    <Card title="Upcoming Birthdays">
      {upcoming.length > 0 ? (
        <ul className="space-y-2 text-sm">
          {upcoming.map((emp) => (
            <li key={emp.id} className="flex justify-between">
              <span>{emp.name}</span>
              <span className="text-muted">{formatDate(emp.birthday)}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted">No upcoming birthdays</p>
      )}
    </Card>
  );
}
