
import { useState } from "react";
import AdminSidebar from "../../components/AdminSidebar";

function AdminUsers() {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [role, setRole] = useState("All");

    const filteredUsers = users.filter(user =>
        (user.name.toLowerCase().includes(search.toLowerCase()) || user.email.toLowerCase().includes(search.toLowerCase())) &&
        (role === "All" || user.role.toLowerCase() === role.toLowerCase())
    );

    function toggleStatus(id) {
        setUsers(users.map(user => user._id === id ? { ...user, status: user.status === "Active" ? "Suspended" : "Active" } : user));
    }

    return (
        <div className="min-h-screen bg-gray-100 flex">
            <AdminSidebar />

            <main className="flex-1 p-6 md:p-10">
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-800">Users</h1>
                    <p className="mt-1 text-gray-500">Manage all registered clients and freelancers.</p>
                </div>

                <div className="mb-6 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-xl border bg-white p-5">
                        <p className="text-sm text-gray-500">Total Users</p>
                        <h2 className="mt-2 text-2xl font-bold">{users.length}</h2>
                    </div>
                    <div className="rounded-xl border bg-white p-5">
                        <p className="text-sm text-gray-500">Clients</p>
                        <h2 className="mt-2 text-2xl font-bold">{users.filter(user => user.role.toLowerCase() === "client").length}</h2>
                    </div>
                    <div className="rounded-xl border bg-white p-5">
                        <p className="text-sm text-gray-500">Freelancers</p>
                        <h2 className="mt-2 text-2xl font-bold">{users.filter(user => user.role.toLowerCase() === "freelancer").length}</h2>
                    </div>
                </div>

                <div className="rounded-2xl border bg-white p-6">
                    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <h2 className="text-lg font-semibold">Registered Users</h2>
                        <div className="flex flex-col gap-3 sm:flex-row">
                            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search users..." className="rounded-lg border px-4 py-2 outline-none focus:border-red-500" />
                            <select value={role} onChange={e => setRole(e.target.value)} className="rounded-lg border px-4 py-2 outline-none focus:border-red-500">
                                <option value="All">All</option>
                                <option value="Client">Client</option>
                                <option value="Freelancer">Freelancer</option>
                            </select>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[650px] text-left">
                            <thead>
                                <tr className="border-b text-sm text-gray-500">
                                    <th className="p-3">Name</th>
                                    <th className="p-3">Email</th>
                                    <th className="p-3">Role</th>
                                    <th className="p-3">Joined</th>
                                    <th className="p-3">Status</th>
                                    <th className="p-3">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredUsers.map(user => (
                                    <tr key={user._id} className="border-b text-sm">
                                        <td className="p-3 font-medium">{user.name}</td>
                                        <td className="p-3 text-gray-500">{user.email}</td>
                                        <td className="p-3">{user.role}</td>
                                        <td className="p-3 text-gray-500">{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "-"}</td>
                                        <td className="p-3">
                                            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${user.status === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                                                {user.status || "Active"}
                                            </span>
                                        </td>
                                        <td className="p-3">
                                            <button onClick={() => toggleStatus(user._id)} className="font-semibold text-red-600 hover:text-red-800">
                                                {user.status === "Active" ? "Suspend" : "Activate"}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {filteredUsers.length === 0 && (
                            <p className="py-8 text-center text-gray-500">No users found.</p>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}

export default AdminUsers;
