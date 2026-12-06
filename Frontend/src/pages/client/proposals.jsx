
function ClientProposals() {
    const proposals = [];

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-800">Proposals</h1>
                <p className="mt-1 text-gray-500">Review proposals received from freelancers.</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border bg-white p-5">
                    <p className="text-sm text-gray-500">Total Proposals</p>
                    <h2 className="mt-2 text-2xl font-bold">{proposals.length}</h2>
                </div>
                <div className="rounded-xl border bg-white p-5">
                    <p className="text-sm text-gray-500">Pending</p>
                    <h2 className="mt-2 text-2xl font-bold">
                        {proposals.filter(p => p.status === "Pending").length}
                    </h2>
                </div>
                <div className="rounded-xl border bg-white p-5">
                    <p className="text-sm text-gray-500">Accepted</p>
                    <h2 className="mt-2 text-2xl font-bold">
                        {proposals.filter(p => p.status === "Accepted").length}
                    </h2>
                </div>
            </div>

            <div className="mt-6 space-y-4">
                {proposals.map(p => (
                    <div key={p._id} className="rounded-2xl border bg-white p-6">
                        <div className="flex flex-col justify-between gap-4 sm:flex-row">
                            <div>
                                <h2 className="text-lg font-semibold">{p.project}</h2>
                                <p className="mt-1 text-sm text-gray-500">
                                    Freelancer: {p.freelancer}
                                </p>
                            </div>
                            <span className="h-fit rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
                                {p.status}
                            </span>
                        </div>

                        <div className="mt-5 grid gap-3 sm:grid-cols-2">
                            <div>
                                <p className="text-xs text-gray-500">Proposed Amount</p>
                                <p className="mt-1 font-semibold">₹{p.amount.toLocaleString("en-IN")}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500">Estimated Duration</p>
                                <p className="mt-1 font-semibold">{p.duration}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {proposals.length === 0 && (
                <div className="mt-6 rounded-2xl border bg-white p-12 text-center">
                    <h2 className="text-lg font-semibold text-gray-800">No Proposals Yet</h2>
                    <p className="mt-2 text-sm text-gray-500">
                        Proposals submitted by freelancers will appear here when they apply to your projects.
                    </p>
                </div>
            )}
        </div>
    );
}

export default ClientProposals;

