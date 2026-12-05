
const payments = [
    { id: "TRX001", project: "React Dashboard", client: "Meena R", date: "05 Dec 2026", amount: "₹7,500", status: "Paid" },
    { id: "TRX002", project: "Business Website", client: "Arun Kumar", date: "Pending", amount: "₹5,000", status: "Pending" },
    { id: "TRX003", project: "Portfolio Website", client: "Karthik S", date: "28 Nov 2026", amount: "₹8,000", status: "Paid" }
];

function FreelancerPayments() {
    return (
        <div>
            <div className="mb-8"><h1 className="text-2xl font-bold text-gray-800">Payments</h1><p className="mt-1 text-gray-500">Track your earnings and payment transactions.</p></div>
            <div className="grid gap-4 sm:grid-cols-3"><div className="rounded-xl border bg-white p-5"><p className="text-sm text-gray-500">Total Earnings</p><h2 className="mt-2 text-2xl font-bold">₹15,500</h2></div><div className="rounded-xl border bg-white p-5"><p className="text-sm text-gray-500">Pending Amount</p><h2 className="mt-2 text-2xl font-bold">₹5,000</h2></div><div className="rounded-xl border bg-white p-5"><p className="text-sm text-gray-500">Transactions</p><h2 className="mt-2 text-2xl font-bold">{payments.length}</h2></div></div>
            <div className="mt-6 overflow-x-auto rounded-2xl border bg-white p-6"><h2 className="mb-5 text-lg font-semibold">Payment History</h2><table className="w-full min-w-[650px] text-left"><thead><tr className="border-b text-sm text-gray-500"><th className="p-3">Transaction</th><th className="p-3">Project</th><th className="p-3">Client</th><th className="p-3">Date</th><th className="p-3">Amount</th><th className="p-3">Status</th></tr></thead><tbody>{payments.map(p => <tr key={p.id} className="border-b text-sm"><td className="p-3">{p.id}</td><td className="p-3 font-medium">{p.project}</td><td className="p-3">{p.client}</td><td className="p-3">{p.date}</td><td className="p-3">{p.amount}</td><td className="p-3"><span className={`rounded-full px-3 py-1 text-xs ${p.status === "Paid" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}>{p.status}</span></td></tr>)}</tbody></table></div>
        </div>
    );
}

export default FreelancerPayments;
