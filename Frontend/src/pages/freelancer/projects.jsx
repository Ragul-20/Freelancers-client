
import { useState } from "react";

function FreelancerProjects() {
    const [projects] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const filteredProjects = projects.filter(p =>
        (p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.client.toLowerCase().includes(search.toLowerCase())) &&
        (category === "All" || p.category === category)
    );

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-800">Find Projects</h1>
                <p className="mt-1 text-gray-500">Discover projects that match your skills.</p>
            </div>

            <div className="mb-6 flex flex-col gap-3 sm:flex-row">
                <input
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Search projects..."
                    className="flex-1 rounded-lg border bg-white p-3 outline-none focus:border-red-500"
                />

                <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    className="rounded-lg border bg-white p-3 outline-none focus:border-red-500"
                >
                    <option value="All">All Categories</option>
                    <option value="Web Development">Web Development</option>
                    <option value="Graphic Design">Graphic Design</option>
                    <option value="React Development">React Development</option>
                </select>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
                {filteredProjects.map(p => (
                    <div key={p._id} className="rounded-2xl border bg-white p-6">
                        <div className="flex items-start justify-between gap-3">
                            <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
                                {p.category}
                            </span>
                            <span className="text-sm font-bold text-green-600">
                                ₹{p.budget.toLocaleString("en-IN")}
                            </span>
                        </div>

                        <h2 className="mt-4 text-lg font-semibold">{p.title}</h2>
                        <p className="mt-2 text-sm text-gray-500">Posted by {p.client}</p>

                        <div className="mt-5 flex justify-between border-t pt-4 text-sm text-gray-500">
                            <span>Duration: {p.duration}</span>
                            <span>Open project</span>
                        </div>

                        <button className="mt-5 w-full rounded-lg bg-red-600 py-3 font-semibold text-white hover:bg-red-700">
                            Submit Proposal
                        </button>
                    </div>
                ))}
            </div>

            {filteredProjects.length === 0 && (
                <div className="rounded-2xl border bg-white p-12 text-center">
                    <h2 className="text-lg font-semibold text-gray-800">No Projects Available</h2>
                    <p className="mt-2 text-sm text-gray-500">
                        There are currently no projects matching your search. Please check again later.
                    </p>
                </div>
            )}
        </div>
    );
}

export default FreelancerProjects;
