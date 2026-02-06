import React, { useState } from "react";

export default function Leave() {
  const [leaves, setLeaves] = useState([]);
  const [formData, setFormData] = useState({
    employeeId: "",
    employeeName: "",
    leaveType: "Sick Leave",
    startDate: "",
    endDate: "",
    reason: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.employeeId && formData.startDate && formData.endDate) {
      setLeaves([
        ...leaves,
        { ...formData, id: Date.now(), status: "Pending" },
      ]);
      setFormData({
        employeeId: "",
        employeeName: "",
        leaveType: "Sick Leave",
        startDate: "",
        endDate: "",
        reason: "",
      });
    }
  };

  const approveLeave = (id) => {
    setLeaves(
      leaves.map((leave) =>
        leave.id === id ? { ...leave, status: "Approved" } : leave,
      ),
    );
  };

  const rejectLeave = (id) => {
    setLeaves(leaves.filter((leave) => leave.id !== id));
  };

  const statusClasses = {
    Pending: "bg-yellow-100 text-yellow-800",
    Approved: "bg-green-100 text-green-800",
    Rejected: "bg-red-100 text-red-800",
  };

  return (
    <div className="space-y-8 p-6">
      <h1 className="text-2xl font-semibold text-default">
        Employee Leave Management
      </h1>

      {/* Leave Form */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 bg-surface p-6 rounded-xl shadow-soft"
      >
        <input
          type="text"
          name="employeeId"
          placeholder="Employee ID"
          value={formData.employeeId}
          onChange={handleChange}
          required
          className="p-3 border border-default rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <input
          type="text"
          name="employeeName"
          placeholder="Employee Name"
          value={formData.employeeName}
          onChange={handleChange}
          required
          className="p-3 border border-default rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <select
          name="leaveType"
          value={formData.leaveType}
          onChange={handleChange}
          className="p-3 border border-default rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option>Sick Leave</option>
          <option>Casual Leave</option>
          <option>Annual Leave</option>
        </select>
        <input
          type="date"
          name="startDate"
          value={formData.startDate}
          onChange={handleChange}
          required
          className="p-3 border border-default rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <input
          type="date"
          name="endDate"
          value={formData.endDate}
          onChange={handleChange}
          required
          className="p-3 border border-default rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <textarea
          name="reason"
          placeholder="Reason"
          value={formData.reason}
          onChange={handleChange}
          className="p-3 border border-default rounded-md focus:outline-none focus:ring-2 focus:ring-primary col-span-full"
        />
        <button
          type="submit"
          className="col-span-full md:col-span-1 lg:col-span-1 bg-primary text-white px-6 py-3 rounded-md hover:opacity-90"
        >
          Submit Leave Request
        </button>
      </form>

      {/* Leaves Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm border border-default rounded-xl overflow-hidden">
          <thead className="bg-surface-muted text-muted">
            <tr>
              <th className="px-4 py-2 text-left">Employee ID</th>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Type</th>
              <th className="px-4 py-2 text-left">Start</th>
              <th className="px-4 py-2 text-left">End</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {leaves.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center py-4 text-muted">
                  No leave requests yet
                </td>
              </tr>
            )}
            {leaves.map((leave) => (
              <tr
                key={leave.id}
                className="border-t border-default hover:bg-surface-muted transition"
              >
                <td className="px-4 py-2">{leave.employeeId}</td>
                <td className="px-4 py-2 font-medium">{leave.employeeName}</td>
                <td className="px-4 py-2">{leave.leaveType}</td>
                <td className="px-4 py-2">{leave.startDate}</td>
                <td className="px-4 py-2">{leave.endDate}</td>
                <td className="px-4 py-2">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${statusClasses[leave.status]}`}
                  >
                    {leave.status}
                  </span>
                </td>
                <td className="px-4 py-2 text-center space-x-2">
                  {leave.status === "Pending" && (
                    <>
                      <button
                        onClick={() => approveLeave(leave.id)}
                        className="bg-green-600 text-white px-3 py-1 rounded-md text-xs hover:opacity-90"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => rejectLeave(leave.id)}
                        className="bg-red-600 text-white px-3 py-1 rounded-md text-xs hover:opacity-90"
                      >
                        Reject
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
