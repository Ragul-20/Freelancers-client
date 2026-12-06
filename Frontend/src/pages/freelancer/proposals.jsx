
import { useState } from "react";

function FreelancerProposals() {
    const [proposals] = useState([]);
    const [filter, setFilter] = useState("All");

    const filtered = proposals.filter(p =>
        filter === "All" || p.status === filter
    );

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-800">My Proposals</h1>
                <p className="mt-1 text-gray-500">Track the proposals you have submitted.</p>
            </div>

            <div className="mb-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border bg-white p-5">
                    <p className="text-sm text-gray-500">Total Proposals</p>
                    <h2 className="mt-2 text-2xl font-bold">{proposals.length}</h2>
                </div>

                <div className="rounded-xl border bg-white p-5">
                    <p className="text-sm text-gray-500">Accepted</p>
                    <h2 className="mt-2 text-2xl font-bold">{proposals.filter(p => p.status === "Accepted").length}</h2>
                </div>

                <div className="rounded-xl border bg-white p-5">
                    <p className="text-sm text-gray-500">Pending</p>
                    <h2 className="mt-2 text-2xl font-bold">{proposals.filter(p => p.status === "Pending").length}</h2>
                </div>
            </div>

            <div className="mb-5 flex justify-end">
                <select value={filter} onChange={e => setFilter(e.target.value)} className="rounded-lg border bg-white p-3 outline-none focus:border-red-500">
                    <option value="All">All Proposals</option>
                    <option value="Pending">Pending</option>
                    <option value="Accepted">Accepted</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Withdrawn">Withdrawn</option>
                </select>
            </div>

            <div className="space-y-4">
                {filtered.map(p => (
                    <div key={p._id} className="rounded-2xl border bg-white p-6">
                        <div className="flex flex-col justify-between gap-3 sm:flex-row">
                            <div>
                                <h2 className="text-lg font-semibold">{p.project}</h2>
                                <p className="mt-1 text-sm text-gray-500">Client: {p.client}</p>
                            </div>

                            <span className={`h-fit rounded-full px-3 py-1 text-xs font-semibold ${
                                p.status === "Accepted" ? "bg-green-100 text-green-700" :
                                p.status === "Rejected" ? "bg-red-100 text-red-700" :
                                "bg-orange-100 text-orange-700"
                            }`}>
                                {p.status}
                            </span>
                        </div>

                        <div className="mt-5 flex flex-wrap gap-8 text-sm">
                            <div>
                                <p className="text-gray-500">Your Bid</p>
                                <p className="mt-1 font-semibold">₹{p.amount.toLocaleString("en-IN")}</p>
                            </div>
                            <div>
                                <p className="text-gray-500">Submitted</p>
                                <p className="mt-1 font-semibold">{new Date(p.createdAt).toLocaleDateString("en-IN")}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filtered.length === 0 && (
                <div className="rounded-2xl border bg-white p-12 text-center">
                    <h2 className="text-lg font-semibold text-gray-800">No Proposals Yet</h2>
                    <p className="mt-2 text-sm text-gray-500">
                        Your submitted proposals will appear here. Find a project and send your first proposal.
                    </p>
                </div>
            )}
        </div>
    );
}

export default FreelancerProposals;
