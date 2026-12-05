
import { useState } from "react";
import AdminSidebar from "../../components/AdminSidebar";

function AdminReports() {
    const [reports, setReports] = useState([]);
    const [filter, setFilter] = useState("All");

    const filteredReports = reports.filter(report => filter === "All" || report.status === filter);

    function resolveReport(id) {
        setReports(reports.map(report => report.id === id ? { ...report, status: "Resolved" } : report));
    }

    return (
        <div className="min-h-screen bg-gray-100 flex">
            <AdminSidebar />

            <main className="flex-1 p-6 md:p-10">
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-800">Reports</h1>
                    <p className="mt-1 text-gray-500">Review and manage user complaints and reports.</p>
                </div>

                <div className="mb-6 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-xl border bg-white p-5">
                        <p className="text-sm text-gray-500">Total Reports</p>
                        <h2 className="mt-2 text-2xl font-bold">{reports.length}</h2>
                    </div>
                    <div className="rounded-xl border bg-white p-5">
                        <p className="text-sm text-gray-500">Pending</p>
                        <h2 className="mt-2 text-2xl font-bold text-orange-500">{reports.filter(report => report.status === "Pending").length}</h2>
                    </div>
                    <div className="rounded-xl border bg-white p-5">
                        <p className="text-sm text-gray-500">Resolved</p>
                        <h2 className="mt-2 text-2xl font-bold text-green-600">{reports.filter(report => report.status === "Resolved").length}</h2>
                    </div>
                </div>

                <div className="rounded-2xl border bg-white p-6">
                    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <h2 className="text-lg font-semibold">Reported Issues</h2>
                        <select value={filter} onChange={e => setFilter(e.target.value)} className="rounded-lg border px-4 py-2 outline-none focus:border-red-500">
                            <option>All</option>
                            <option>Pending</option>
                            <option>Resolved</option>
                        </select>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[650px] text-left">
                            <thead>
                                <tr className="border-b text-sm text-gray-500">
                                    <th className="p-3">Report ID</th>
                                    <th className="p-3">Subject</th>
                                    <th className="p-3">Reported By</th>
                                    <th className="p-3">Category</th>
                                    <th className="p-3">Date</th>
                                    <th className="p-3">Status</th>
                                    <th className="p-3">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredReports.map(report => (
                                    <tr key={report.id} className="border-b text-sm">
                                        <td className="p-3 font-medium">{report.id}</td>
                                        <td className="p-3">{report.subject}</td>
                                        <td className="p-3">{report.reportedBy}</td>
                                        <td className="p-3">{report.category}</td>
                                        <td className="p-3 text-gray-500">{report.date}</td>
                                        <td className="p-3">
                                            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${report.status === "Pending" ? "bg-orange-100 text-orange-700" : "bg-green-100 text-green-700"}`}>
                                                {report.status}
                                            </span>
                                        </td>
                                        <td className="p-3">
                                            {report.status === "Pending" ? (
                                                <button onClick={() => resolveReport(report.id)} className="font-semibold text-red-600 hover:text-red-800">Resolve</button>
                                            ) : (
                                                <span className="text-gray-400">Completed</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {filteredReports.length === 0 && (
                            <p className="py-8 text-center text-gray-500">No reports found.</p>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}

export default AdminReports;
