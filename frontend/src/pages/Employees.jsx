import PageWrapper from "../components/layout/PageWrapper";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import Loader from "../components/common/Loader";
import EmptyState from "../components/common/EmptyState";
import {
  getEmployees,
  createEmployee,
  deleteEmployee,
} from "../api/employee.api";
import useFetch from "../hooks/useFetch";
import { useState } from "react";

export default function Employees() {
  const { data, loading, error, refetch } = useFetch(getEmployees);
  const [form, setForm] = useState({
    employeeId: "",
    name: "",
    email: "",
    department: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    try {
      setSubmitting(true);
      await createEmployee(form);
      setForm({ employeeId: "", name: "", email: "", department: "" });
      await refetch(); // 🔥 auto refresh
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    await deleteEmployee(id);
    await refetch(); // 🔥 auto refresh
  };

  if (loading) return <Loader />;
  if (error) return <EmptyState message={error} />;

  return (
    <PageWrapper title="Employee Management">
      {/* Form Card */}
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Input
            label="Employee ID"
            value={form.employeeId}
            onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
          />
          <Input
            label="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <Input
            label="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <Input
            label="Department"
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
          />
        </div>

        <div className="mt-4">
          <Button loading={submitting} onClick={handleSubmit}>
            Add Employee
          </Button>
        </div>
      </div>

      {/* Table */}
      {data.length === 0 ? (
        <EmptyState message="No employees found" />
      ) : (
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="w-full border-collapse">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="p-3">Employee ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th className="text-right p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((emp) => (
                <tr key={emp.id} className="border-t hover:bg-gray-50">
                  <td className="p-3">{emp.employeeId}</td>
                  <td>{emp.name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.department}</td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => handleDelete(emp.id)}
                      className="text-red-600 hover:underline"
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
    </PageWrapper>
  );
}
