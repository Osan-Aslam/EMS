import { useState, useEffect } from "react";
import { Input } from "./Input";
import { Section } from "./Section";
import { Select } from "./Select";
import { Textarea } from "./Textarea";
import { FormControl, InputLabel, MenuItem, TextField } from "@mui/material";
import { Dropdown } from "../Dropdown";

function Form({ initialValues, onSubmit, isEdit = false }) {
  const [formData, setFormData] = useState(initialValues);

  useEffect(() => {
    setFormData(initialValues);
  }, [initialValues]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-default bg-surface p-8 shadow-soft space-y-8"
    >
      <Section title="Personal Information">
        <Input
          fullWidth
          label="Full Name"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          className="text-sm"
        />
        <Input
          label="CNIC"
          name="cnic"
          value={formData.cnic}
          onChange={handleChange}
        />
        <Input
          type="date"
          name="dateOfBirth"
          value={formData.dateOfBirth}
          onChange={handleChange}
        />
        <Input
          type="date"
          name="joiningDate"
          value={formData.joiningDate}
          onChange={handleChange}
        />
      </Section>

      <Section title="Job Information">
        <Input
          label="Department"
          name="department"
          value={formData.department}
          onChange={handleChange}
        />
        <Input
          label="Department Head"
          name="departmentHead"
          value={formData.departmentHead}
          onChange={handleChange}
        />
        <Input
          type="number"
          label="Current Salary"
          name="currentSalary"
          value={formData.currentSalary}
          onChange={handleChange}
        />
        <Input
          label="Job Title"
          name="jobTitle"
          value={formData.jobTitle}
          onChange={handleChange}
        />
      </Section>

      <Section title="Contact Information">
        <Dropdown
          label="Employment Status"
          name="employmentStatus"
          value={formData.employmentStatus}
          onChange={handleChange}
          options={["Active", "Resigned", "Terminated"]}
        />
        <Input
          label="Phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
        />
        <Input
          type="email"
          label="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
        <Input
          label="Emergency Contact"
          name="emergencyContact"
          value={formData.emergencyContact}
          onChange={handleChange}
        />
      </Section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Textarea
          label="Address"
          name="address"
          value={formData.address}
          onChange={handleChange}
        />
        <Textarea
          label="Notes"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
        />
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <button
          type="submit"
          className="rounded-md bg-primary px-6 py-2 text-sm font-medium text-white"
        >
          {isEdit ? "Update Employee" : "Save Employee"}
        </button>
      </div>
    </form>
  );
}

export default Form;
