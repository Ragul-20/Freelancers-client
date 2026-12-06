
function ClientPayments() {
    const payments = [];

    const totalPaid = payments
        .filter(p => p.status === "Paid")
        .reduce((total, p) => total + p.amount, 0);

    const pendingPayments = payments
        .filter(p => p.status === "Pending")
        .reduce((total, p) => total + p.amount, 0);

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-800">Payments</h1>
                <p className="mt-1 text-gray-500">View your payment history and project transactions.</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border bg-white p-5">
                    <p className="text-sm text-gray-500">Total Paid</p>
                    <h2 className="mt-2 text-2xl font-bold">₹{totalPaid.toLocaleString("en-IN")}</h2>
                </div>
                <div className="rounded-xl border bg-white p-5">
                    <p className="text-sm text-gray-500">Pending Payments</p>
                    <h2 className="mt-2 text-2xl font-bold">₹{pendingPayments.toLocaleString("en-IN")}</h2>
                </div>
                <div className="rounded-xl border bg-white p-5">
                    <p className="text-sm text-gray-500">Transactions</p>
                    <h2 className="mt-2 text-2xl font-bold">{payments.length}</h2>
                </div>
            </div>

            <div className="mt-6 overflow-x-auto rounded-2xl border bg-white p-6">
                <h2 className="mb-5 text-lg font-semibold">Transaction History</h2>

                <table className="w-full min-w-[650px] text-left">
                    <thead>
                        <tr className="border-b text-sm text-gray-500">
                            <th className="p-3">Transaction ID</th>
                            <th className="p-3">Project</th>
                            <th className="p-3">Date</th>
                            <th className="p-3">Amount</th>
                            <th className="p-3">Method</th>
                            <th className="p-3">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {payments.map(p => (
                            <tr key={p._id} className="border-b text-sm">
                                <td className="p-3">{p.transactionId}</td>
                                <td className="p-3 font-medium">{p.project}</td>
                                <td className="p-3">{new Date(p.createdAt).toLocaleDateString("en-IN")}</td>
                                <td className="p-3">₹{p.amount.toLocaleString("en-IN")}</td>
                                <td className="p-3">{p.method}</td>
                                <td className="p-3">
                                    <span className={`rounded-full px-3 py-1 text-xs ${p.status === "Paid" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}>
                                        {p.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {payments.length === 0 && (
                    <div className="py-12 text-center">
                        <h3 className="text-lg font-semibold text-gray-700">No Transactions Yet</h3>
                        <p className="mt-2 text-sm text-gray-500">
                            Your project payment transactions will appear here.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ClientPayments;
