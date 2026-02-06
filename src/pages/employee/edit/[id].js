import { useRouter } from "next/router";
import Form from "../../../../components/EmployeeComponents/Form";

const EditEmployee = () => {
  const { id } = useRouter().query;

  const employee = {
    fullName: "John Doe",
    cnic: "12345",
    dateOfBirth: "1998-01-01",
    joiningDate: "2022-05-01",
    department: "IT",
    departmentHead: "William",
    currentSalary: "50000",
    jobTitle: "Developer",
    employmentStatus: "Active",
    phone: "0300000000",
    email: "john@test.com",
    address: "Lahore",
    emergencyContact: "0311111111",
    notes: "Senior dev",
  };

  const handleUpdate = (data) => {
    console.log("UPDATE:", id, data);
    // PUT API
  };

  return (
    <>
      <h1 className="text-xl font-semibold mb-6">Edit Employee</h1>
      <Form initialValues={employee} onSubmit={handleUpdate} isEdit />
    </>
  );
};

export default EditEmployee;
