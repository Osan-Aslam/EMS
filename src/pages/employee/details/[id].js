import { useRouter } from "next/router";
import { Info } from "../../../../components/EmployeeComponents/Info";

const EmployeeDetails = () => {
  const router = useRouter();
  const employee = {
    fullName: "Ali Khan",
    cnic: "35202-1234567-1",
    dateOfBirth: "1995-04-12",
    joiningDate: "2022-01-10",
    department: "Engineering",
    departmentHead: "Ahmed Raza",
    currentSalary: "120000",
    jobTitle: "Frontend Developer",
    employmentStatus: "Active",
    phone: "+92 300 1234567",
    email: "ali.khan@email.com",
    address: "Lahore, Pakistan",
    emergencyContact: "Father - 0301 9876543",
    notes: "Excellent performance and punctual.",
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => router.back()}
          className="text-sm text-blue-600 hover:underline cursor-pointer"
        >
          ← Back
        </button>

        <span
          className={`px-3 py-1 text-sm rounded-full ${
            employee.employmentStatus === "Active"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {employee.employmentStatus}
        </span>
      </div>

      <div className="bg-white shadow rounded-lg p-6 space-y-8">
        <h1 className="text-2xl font-semibold">{employee.fullName}</h1>

        <section>
          <h2 className="text-lg font-semibold mb-4">Personal Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Info label="CNIC" value={employee.cnic} />
            <Info label="Date of Birth" value={employee.dateOfBirth} />
            <Info label="Joining Date" value={employee.joiningDate} />
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-4">Job Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Info label="Department" value={employee.department} />
            <Info label="Department Head" value={employee.departmentHead} />
            <Info label="Job Title" value={employee.jobTitle} />
            <Info
              label="Current Salary"
              value={`Rs ${employee.currentSalary}`}
            />
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-4">Contact Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Info label="Phone" value={employee.phone} />
            <Info label="Email" value={employee.email} />
            <Info label="Emergency Contact" value={employee.emergencyContact} />
            <Info label="Address" value={employee.address} />
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-2">Notes</h2>
          <p className="text-gray-700 bg-gray-50 p-4 rounded">
            {employee.notes || "No notes available."}
          </p>
        </section>
      </div>
    </div>
  );
};

export default EmployeeDetails;
