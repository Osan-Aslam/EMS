import Form from "../../../components/EmployeeComponents/Form";

const CreateEmployee = () => {
  const handleCreate = (data) => {
    console.log("CREATE:", data);
    // POST API
  };

  return (
    <>
      <h1 className="text-xl font-semibold mb-6">Add Employee</h1>
      <Form
        initialValues={{
          fullName: "",
          cnic: "",
          dateOfBirth: "",
          joiningDate: "",
          department: "",
          departmentHead: "",
          currentSalary: "",
          jobTitle: "",
          employmentStatus: "Active",
          phone: "",
          email: "",
          address: "",
          emergencyContact: "",
          notes: "",
        }}
        onSubmit={handleCreate}
      />
    </>
  );
};

export default CreateEmployee;
