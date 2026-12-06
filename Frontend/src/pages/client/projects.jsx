
import { useState } from "react";

function ClientProjects() {
    const [projects, setProjects] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [title, setTitle] = useState("");
    const [budget, setBudget] = useState("");
    const [deadline, setDeadline] = useState("");

    function addProject(e) {
        e.preventDefault();

        if (!title.trim() || !budget || !deadline) return;

        setProjects([...projects, {
            id: Date.now(),
            title,
            freelancer: "Not assigned",
            budget: Number(budget),
            deadline,
            status: "Open"
        }]);

        setTitle("");
        setBudget("");
        setDeadline("");
        setShowForm(false);
    }

    return (
        <div>
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">My Projects</h1>
                    <p className="mt-1 text-gray-500">Create and manage your projects.</p>
                </div>
                <button onClick={() => setShowForm(!showForm)} className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700">
                    + Post a Project
                </button>
            </div>

            {showForm && (
                <form onSubmit={addProject} className="mb-6 grid gap-4 rounded-2xl border bg-white p-6 sm:grid-cols-3">
                    <input required value={title} onChange={e => setTitle(e.target.value)} placeholder="Project title" className="rounded-lg border p-3" />
                    <input required type="number" min="1" value={budget} onChange={e => setBudget(e.target.value)} placeholder="Budget (₹)" className="rounded-lg border p-3" />
                    <input required type="date" value={deadline} onChange={e => setDeadline(e.target.value)} className="rounded-lg border p-3" />
                    <button type="submit" className="rounded-lg bg-red-600 p-3 font-semibold text-white sm:col-span-3">
                        Create Project
                    </button>
                </form>
            )}

            <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border bg-white p-5">
                    <p className="text-sm text-gray-500">Total Projects</p>
                    <h2 className="mt-2 text-2xl font-bold">{projects.length}</h2>
                </div>
                <div className="rounded-xl border bg-white p-5">
                    <p className="text-sm text-gray-500">In Progress</p>
                    <h2 className="mt-2 text-2xl font-bold">{projects.filter(p => p.status === "In Progress").length}</h2>
                </div>
                <div className="rounded-xl border bg-white p-5">
                    <p className="text-sm text-gray-500">Completed</p>
                    <h2 className="mt-2 text-2xl font-bold">{projects.filter(p => p.status === "Completed").length}</h2>
                </div>
            </div>

            <div className="mt-6 overflow-x-auto rounded-2xl border bg-white p-6">
                <h2 className="mb-5 text-lg font-semibold">Project List</h2>

                <table className="w-full min-w-[650px] text-left">
                    <thead>
                        <tr className="border-b text-sm text-gray-500">
                            <th className="p-3">Project</th>
                            <th className="p-3">Freelancer</th>
                            <th className="p-3">Budget</th>
                            <th className="p-3">Deadline</th>
                            <th className="p-3">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {projects.map(p => (
                            <tr key={p.id} className="border-b text-sm">
                                <td className="p-3 font-medium">{p.title}</td>
                                <td className="p-3">{p.freelancer}</td>
                                <td className="p-3">₹{p.budget.toLocaleString("en-IN")}</td>
                                <td className="p-3">{p.deadline}</td>
                                <td className="p-3">
                                    <span className="rounded-full bg-red-50 px-3 py-1 text-xs text-red-600">{p.status}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {projects.length === 0 && (
                    <div className="py-12 text-center">
                        <h3 className="text-lg font-semibold text-gray-700">No Projects Yet</h3>
                        <p className="mt-2 text-sm text-gray-500">Create your first project to get started.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ClientProjects;
