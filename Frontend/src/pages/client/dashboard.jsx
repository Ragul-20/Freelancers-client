
import { useNavigate } from "react-router-dom";

function ClientDashboard() {
    const navigate = useNavigate();

    return (
        <div>
            <div className="mb-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Overview</h2>
                    <p className="mt-1 text-gray-500">Welcome to your Collabio workspace.</p>
                </div>

                <button onClick={() => navigate("/client/projects")} className="rounded-lg bg-red-600 px-5 py-3 text-white hover:bg-red-700">
                    + Post a Project
                </button>
            </div>

            <div className="rounded-2xl border bg-white p-10 text-center">
                <h3 className="text-xl font-semibold text-gray-800">Welcome to Collabio!</h3>
                <p className="mt-2 text-gray-500">You haven't created any projects yet.</p>
                <button onClick={() => navigate("/client/projects")} className="mt-6 rounded-lg bg-red-600 px-5 py-3 text-white hover:bg-red-700">
                    Create Your First Project
                </button>
            </div>
        </div>
    );
}

export default ClientDashboard;
