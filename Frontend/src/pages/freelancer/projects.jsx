
import { useState } from "react";

const projectList = [
    { id: 1, title: "Business Website Development", client: "Arun Kumar", category: "Web Development", budget: "₹10,000", duration: "15 days" },
    { id: 2, title: "Social Media Design", client: "Vijay M", category: "Graphic Design", budget: "₹5,000", duration: "7 days" },
    { id: 3, title: "React Dashboard", client: "Meena R", category: "React Development", budget: "₹15,000", duration: "20 days" },
    { id: 4, title: "Portfolio Website", client: "Karthik S", category: "Web Development", budget: "₹8,000", duration: "10 days" }
];

function FreelancerProjects() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [applied, setApplied] = useState([]);

    const filteredProjects = projectList.filter(p => (p.title.toLowerCase().includes(search.toLowerCase()) || p.client.toLowerCase().includes(search.toLowerCase())) && (category === "All" || p.category === category));

    return (
        <div>
            <div className="mb-8"><h1 className="text-2xl font-bold text-gray-800">Find Projects</h1><p className="mt-1 text-gray-500">Discover projects that match your skills.</p></div>
            <div className="mb-6 flex flex-col gap-3 sm:flex-row"><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search projects..." className="flex-1 rounded-lg border p-3 outline-none focus:border-red-500" /><select value={category} onChange={e => setCategory(e.target.value)} className="rounded-lg border p-3"><option>All</option><option>Web Development</option><option>Graphic Design</option><option>React Development</option></select></div>
            <div className="grid gap-5 md:grid-cols-2">{filteredProjects.map(p => <div key={p.id} className="rounded-2xl border bg-white p-6"><div className="flex items-start justify-between gap-3"><span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">{p.category}</span><span className="text-sm font-bold text-green-600">{p.budget}</span></div><h2 className="mt-4 text-lg font-semibold">{p.title}</h2><p className="mt-2 text-sm text-gray-500">Posted by {p.client}</p><div className="mt-5 flex justify-between border-t pt-4 text-sm text-gray-500"><span>Duration: {p.duration}</span><span>Open project</span></div><button disabled={applied.includes(p.id)} onClick={() => setApplied([...applied, p.id])} className="mt-5 w-full rounded-lg bg-red-600 py-3 font-semibold text-white hover:bg-red-700 disabled:bg-gray-300">{applied.includes(p.id) ? "Proposal Submitted" : "Submit Proposal"}</button></div>)}</div>
            {filteredProjects.length === 0 && <p className="rounded-xl border bg-white p-8 text-center text-gray-500">No projects found.</p>}
        </div>
    );
}

export default FreelancerProjects;
