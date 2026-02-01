import PageWrapper from "../components/layout/PageWrapper";

export default function Dashboard() {
  return (
    <PageWrapper title="HRMS Dashboard">
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-sm text-gray-500">Total Employees</h3>
          <p className="text-3xl font-semibold mt-2">—</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-sm text-gray-500">Present Today</h3>
          <p className="text-3xl font-semibold mt-2">—</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-sm text-gray-500">Absent Today</h3>
          <p className="text-3xl font-semibold mt-2">—</p>
        </div>
      </div>

      <p className="text-gray-500 mt-6">
        Dashboard summary will be populated once backend APIs are connected.
      </p>
    </PageWrapper>
  );
}
