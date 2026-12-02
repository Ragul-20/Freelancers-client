import { useState } from "react";
import API from "../../components/api";

function AdminDashboard() {
    const [activePage, setActivePage] = useState("Overview");
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);

    const menu = ["Overview", "Users", "Reports", "Settings"];

    async function fetchUsers() {
        try {
            setLoading(true);

            const token = localStorage.getItem("token");

            const response = await API.get("/api/users/getUsers", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setUsers(response.data.data);

        } catch (error) {
            console.log(error.response?.data || error.message);
            alert(error.response?.data?.message || "Failed to fetch users");
        } finally {
            setLoading(false);
        }
    }

    function handleMenu(item) {
        setActivePage(item);

        if (item === "Users") {
            fetchUsers();
        }
    }

    return (
        <div className="min-h-screen bg-gray-100 flex">

            <aside className="w-64 bg-white border-r p-6 hidden md:block">
                <h1 className="text-2xl font-bold text-red-600 mb-1">Collabio</h1>
                <p className="text-sm text-gray-500 mb-8">Admin Panel</p>

                <nav className="space-y-2">
                    {menu.map((item) => (
                        <button
                            key={item}
                            onClick={() => handleMenu(item)}
                            className={`w-full text-left p-3 rounded-lg ${activePage === item ? "bg-red-600 text-white" : "text-gray-600 hover:bg-gray-100"}`}>
                            {item}
                        </button>
                    ))}
                </nav>
            </aside>

            <main className="flex-1 p-6 md:p-10">

                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800">{activePage}</h2>
                        <p className="text-gray-500 mt-1">Manage your Collabio platform.</p>
                    </div>
                </div>

                {activePage === "Overview" && (
                    <div className="bg-white border rounded-2xl p-10 text-center">
                        <h3 className="text-xl font-semibold text-gray-800">Welcome to Collabio Admin!</h3>
                        <p className="text-gray-500 mt-2">Manage users and monitor the platform.</p>
                    </div>
                )}

                {activePage === "Users" && (
                    <div className="bg-white border rounded-2xl p-6">
                        <h3 className="text-xl font-semibold mb-4">Registered Users</h3>

                        {loading ? (
                            <p>Loading users...</p>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="border-b">
                                            <th className="p-3">Name</th>
                                            <th className="p-3">Email</th>
                                            <th className="p-3">Role</th>
                                            <th className="p-3">Age</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {users.map((user) => (
                                            <tr key={user._id} className="border-b">
                                                <td className="p-3">{user.name}</td>
                                                <td className="p-3">{user.email}</td>
                                                <td className="p-3">{user.role}</td>
                                                <td className="p-3">{user.age}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>

                                {users.length === 0 && (
                                    <p className="text-center p-4 text-gray-500">No users found.</p>
                                )}
                            </div>
                        )}
                    </div>
                )}

                {["Reports", "Settings"].includes(activePage) && (
                    <div className="bg-white border rounded-2xl p-10 text-center">
                        <h3 className="text-xl font-semibold text-gray-800">{activePage}</h3>
                        <p className="text-gray-500 mt-2">This section is coming soon.</p>
                    </div>
                )}

            </main>
        </div>
    );
}

export default AdminDashboard;
