import { useState } from "react";

function AdminDashboard() {
    const [activePage, setActivePage] = useState("Overview");

    const menu = ["Overview", "Users", "Reports", "Settings"];

    return (
        <div className="min-h-screen bg-gray-100 flex">

            <aside className="w-64 bg-white border-r p-6 hidden md:block">
                <h1 className="text-2xl font-bold text-indigo-600 mb-1">Collabio</h1>
                <p className="text-sm text-gray-500 mb-8">Admin Panel</p>

                <nav className="space-y-2">
                    {menu.map((item) => (
                        <button
                            key={item}
                            onClick={() => setActivePage(item)}
                            className={`w-full text-left p-3 rounded-lg ${activePage === item ? "bg-indigo-600 text-white" : "text-gray-600 hover:bg-gray-100"}`}
                        >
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
                {activePage !== "Overview" && (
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
