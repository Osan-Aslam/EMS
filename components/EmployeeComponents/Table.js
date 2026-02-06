import Link from "next/link";
import toast from "react-hot-toast";

function Table({ loading, error, setEmployees, employees }) {
  const handleEdit = (id) => {
    console.log("Edit employee:", id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure?")) {
      setEmployees((prev) => prev.filter((emp) => emp.id !== id));
    }
    toast.success("Employee Deleted Successfully");
  };
  return (
    <>
      {!loading && !error && employees.length > 0 && (
        <div className="overflow-hidden rounded-xl border bg-white md:scroll-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-200 text-gray-500">
              <tr>
                <th className="px-6 py-3 text-left">ID</th>
                <th className="px-6 py-3 text-left">Name</th>
                <th className="px-6 py-3 text-left">Email</th>
                <th className="px-6 py-3 text-left">Department</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id} className="border-t hover:bg-gray-50">
                  <td className="px-6 py-4">{emp.id}</td>
                  <td className="px-6 py-4 font-medium">{emp.name}</td>
                  <td className="px-6 py-4">{emp.email}</td>
                  <td className="px-6 py-4">{emp.department}</td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <Link href={`/employee/edit/${emp.id}`}>
                      <button
                        onClick={() => handleEdit(emp.id)}
                        className="rounded border px-3 py-1 text-xs cursor-pointer"
                      >
                        Edit
                      </button>
                    </Link>
                    <Link href={`/employee/details/${emp.id}`}>
                      <button className="rounded border px-3 py-1 text-xs cursor-pointer">
                        Details
                      </button>
                    </Link>
                    <button
                      onClick={() => handleDelete(emp.id)}
                      className="rounded bg-red-600 px-3 py-1 text-xs text-white cursor-pointer"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

export default Table;
