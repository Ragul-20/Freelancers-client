
import { useState } from "react";

const proposalList = [
    { id: 1, project: "Business Website", client: "Arun Kumar", amount: "₹10,000", date: "04 Dec 2026", status: "Pending" },
    { id: 2, project: "React Dashboard", client: "Meena R", amount: "₹15,000", date: "02 Dec 2026", status: "Accepted" },
    { id: 3, project: "Portfolio Website", client: "Karthik S", amount: "₹8,000", date: "30 Nov 2026", status: "Rejected" }
];

function FreelancerProposals() {
    const [proposals, setProposals] = useState(proposalList);
    const [filter, setFilter] = useState("All");

    const filtered = proposals.filter(p => filter === "All" || p.status === filter);

    function withdrawProposal(id) {
        setProposals(proposals.map(p => p.id === id ? { ...p, status: "Withdrawn" } : p));
    }

    return (
        <div>
            <div className="mb-8"><h1 className="text-2xl font-bold text-gray-800">My Proposals</h1><p className="mt-1 text-gray-500">Track the proposals you have submitted.</p></div>
            <div className="mb-6 grid gap-4 sm:grid-cols-3"><div className="rounded-xl border bg-white p-5"><p className="text-sm text-gray-500">Total Proposals</p><h2 className="mt-2 text-2xl font-bold">{proposals.length}</h2></div><div className="rounded-xl border bg-white p-5"><p className="text-sm text-gray-500">Accepted</p><h2 className="mt-2 text-2xl font-bold">{proposals.filter(p => p.status === "Accepted").length}</h2></div><div className="rounded-xl border bg-white p-5"><p className="text-sm text-gray-500">Pending</p><h2 className="mt-2 text-2xl font-bold">{proposals.filter(p => p.status === "Pending").length}</h2></div></div>
            <div className="mb-5 flex justify-end"><select value={filter} onChange={e => setFilter(e.target.value)} className="rounded-lg border p-3"><option>All</option><option>Pending</option><option>Accepted</option><option>Rejected</option><option>Withdrawn</option></select></div>
            <div className="space-y-4">{filtered.map(p => <div key={p.id} className="rounded-2xl border bg-white p-6"><div className="flex flex-col justify-between gap-3 sm:flex-row"><div><h2 className="text-lg font-semibold">{p.project}</h2><p className="mt-1 text-sm text-gray-500">Client: {p.client}</p></div><span className="h-fit rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">{p.status}</span></div><div className="mt-5 flex flex-wrap gap-8 text-sm"><div><p className="text-gray-500">Your Bid</p><p className="mt-1 font-semibold">{p.amount}</p></div><div><p className="text-gray-500">Submitted</p><p className="mt-1 font-semibold">{p.date}</p></div></div>{p.status === "Pending" && <button onClick={() => withdrawProposal(p.id)} className="mt-5 rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600">Withdraw Proposal</button>}</div>)}</div>
        </div>
    );
}

export default FreelancerProposals;
