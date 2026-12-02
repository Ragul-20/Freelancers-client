import { useState } from "react";
import API from "../../components/api";
function FreelancerDashboard() {
    const [activePage, setActivePage] = useState("Overview");
    const menu = ["Overview", "My Projects", "Proposals", "Messages", "Settings"];
    return (
        <div className="min-h-screen bg-gray-100 flex">

            <aside className="w-64 bg-white border-r p-6 hidden md:block">
                <h1 className="text-2xl font-bold text-red-600 mb-1">Collabio</h1>
                <p className="text-sm text-gray-500 mb-8">Freelancer Workspace</p>

                <nav className="space-y-2">
                    {menu.map((item) => (
                        <button
                            key={item}
                            onClick={() => setActivePage(item)}
                            className={`w-full text-left p-3 rounded-lg ${activePage === item ? "bg-red-600 text-white" : "text-gray-600 hover:bg-gray-100"}`}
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
                        <p className="text-gray-500 mt-1">Welcome to your Collabio workspace.</p>
                    </div>

                    <button className="bg-red-600 text-white px-5 py-3 rounded-lg hover:bg-red-700">
                        Browse Projects
                    </button>
                </div>

                {activePage === "Overview" && (
                    <div className="bg-white border rounded-2xl p-10 text-center">
                        <h3 className="text-xl font-semibold text-gray-800">Welcome to Collabio!</h3>
                        <p className="text-gray-500 mt-2">You haven't started any projects yet.</p>
                        <button className="mt-6 bg-red-600 text-white px-5 py-3 rounded-lg hover:bg-red-700">
                            Browse Projects
                        </button>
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

export default FreelancerDashboard;
