import { useState } from "react";
import PageWrapper from "../components/layout/PageWrapper";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import { markAttendance } from "../api/attendance.api";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Ensure toast container is somewhere in App.jsx or root
// <ToastContainer position="top-right" autoClose={3000} />

export default function Attendance() {
  const [form, setForm] = useState({
    employeeId: "",
    date: "",
    status: "Present",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!form.employeeId || !form.date) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      setSubmitting(true);
      await markAttendance(form);
      toast.success("Attendance marked successfully!");
      setForm({ employeeId: "", date: "", status: "Present" });
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to mark attendance");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageWrapper title="Attendance">
      <div className="bg-white shadow-md rounded-lg p-6 max-w-3xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            label="Employee ID"
            value={form.employeeId}
            onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
          />
          <Input
            type="date"
            label="Date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
          <div className="flex flex-col">
            <label className="mb-1 font-medium text-gray-700">Status</label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="border rounded-md px-3 py-2 focus:ring focus:ring-blue-300"
            >
              <option>Present</option>
              <option>Absent</option>
            </select>
          </div>
        </div>

        <div className="mt-6">
          <Button
            onClick={handleSubmit}
            disabled={submitting}
            loading={submitting} // assuming your Button handles loading internally
          >
            {submitting ? "Marking..." : "Mark Attendance"}
          </Button>
        </div>
      </div>
    </PageWrapper>
  );
}
