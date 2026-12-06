
import { useNavigate } from "react-router-dom";

function FreelancerDashboard() {
    const navigate = useNavigate();

    return (
        <div>
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Overview</h2>
                    <p className="text-gray-500 mt-1">Welcome to your Collabio workspace.</p>
                </div>

                <button onClick={() => navigate("/freelancer/projects")} className="bg-red-600 text-white px-5 py-3 rounded-lg hover:bg-red-700">
                    Browse Projects
                </button>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 mb-8">
                <div className="bg-white border rounded-2xl p-6">
                    <p className="text-sm text-gray-500">My Projects</p>
                    <h3 className="text-3xl font-bold text-gray-800 mt-3">0</h3>
                </div>

                <div className="bg-white border rounded-2xl p-6">
                    <p className="text-sm text-gray-500">Proposals Sent</p>
                    <h3 className="text-3xl font-bold text-gray-800 mt-3">0</h3>
                </div>

                <div className="bg-white border rounded-2xl p-6">
                    <p className="text-sm text-gray-500">Total Earnings</p>
                    <h3 className="text-3xl font-bold text-gray-800 mt-3">₹0</h3>
                </div>
            </div>

            <div className="bg-white border rounded-2xl p-8 md:p-10 text-center">
                <h3 className="text-xl font-semibold text-gray-800">Welcome to Collabio!</h3>
                <p className="text-gray-500 mt-2">You haven't started any projects yet.</p>

                <button onClick={() => navigate("/freelancer/projects")} className="mt-6 bg-red-600 text-white px-5 py-3 rounded-lg hover:bg-red-700">
                    Find Your First Project
                </button>
            </div>
        </div>
    );
}

export default FreelancerDashboard;
