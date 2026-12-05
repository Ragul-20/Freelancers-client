
import { useState } from "react";

const initialProjects = [
    { id: 1, title: "E-commerce Website", freelancer: "Priya S", budget: "₹12,000", deadline: "15 Dec 2026", status: "In Progress" },
    { id: 2, title: "Portfolio Website", freelancer: "Not assigned", budget: "₹8,000", deadline: "20 Dec 2026", status: "Open" },
    { id: 3, title: "Mobile App UI", freelancer: "Meena R", budget: "₹15,000", deadline: "25 Dec 2026", status: "Completed" }
];

function ClientProjects() {
    const [projects, setProjects] = useState(initialProjects);
    const [showForm, setShowForm] = useState(false);
    const [title, setTitle] = useState("");
    const [budget, setBudget] = useState("");
    const [deadline, setDeadline] = useState("");

    function addProject(e) {
        e.preventDefault();
        setProjects([...projects, { id: Date.now(), title, freelancer: "Not assigned", budget: `₹${budget}`, deadline, status: "Open" }]);
        setTitle("");
        setBudget("");
        setDeadline("");
        setShowForm(false);
    }

    return (
        <div>
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><h1 className="text-2xl font-bold text-gray-800">My Projects</h1><p className="mt-1 text-gray-500">Create and manage your projects.</p></div><button onClick={() => setShowForm(!showForm)} className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700">+ Post a Project</button></div>
            {showForm && <form onSubmit={addProject} className="mb-6 grid gap-4 rounded-2xl border bg-white p-6 sm:grid-cols-3"><input required value={title} onChange={e => setTitle(e.target.value)} placeholder="Project title" className="rounded-lg border p-3" /><input required type="number" value={budget} onChange={e => setBudget(e.target.value)} placeholder="Budget (₹)" className="rounded-lg border p-3" /><input required type="date" value={deadline} onChange={e => setDeadline(e.target.value)} className="rounded-lg border p-3" /><button className="rounded-lg bg-red-600 p-3 font-semibold text-white sm:col-span-3">Create Project</button></form>}
            <div className="grid gap-4 sm:grid-cols-3"><div className="rounded-xl border bg-white p-5"><p className="text-sm text-gray-500">Total Projects</p><h2 className="mt-2 text-2xl font-bold">{projects.length}</h2></div><div className="rounded-xl border bg-white p-5"><p className="text-sm text-gray-500">In Progress</p><h2 className="mt-2 text-2xl font-bold">{projects.filter(p => p.status === "In Progress").length}</h2></div><div className="rounded-xl border bg-white p-5"><p className="text-sm text-gray-500">Completed</p><h2 className="mt-2 text-2xl font-bold">{projects.filter(p => p.status === "Completed").length}</h2></div></div>
            <div className="mt-6 overflow-x-auto rounded-2xl border bg-white p-6"><h2 className="mb-5 text-lg font-semibold">Project List</h2><table className="w-full min-w-[650px] text-left"><thead><tr className="border-b text-sm text-gray-500"><th className="p-3">Project</th><th className="p-3">Freelancer</th><th className="p-3">Budget</th><th className="p-3">Deadline</th><th className="p-3">Status</th></tr></thead><tbody>{projects.map(p => <tr key={p.id} className="border-b text-sm"><td className="p-3 font-medium">{p.title}</td><td className="p-3">{p.freelancer}</td><td className="p-3">{p.budget}</td><td className="p-3">{p.deadline}</td><td className="p-3"><span className="rounded-full bg-red-50 px-3 py-1 text-xs text-red-600">{p.status}</span></td></tr>)}</tbody></table></div>
        </div>
    );
}

export default ClientProjects;
