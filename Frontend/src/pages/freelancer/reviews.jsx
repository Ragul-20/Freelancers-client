
function FreelancerReviews() {
    const reviews = [];

    const average = reviews.length > 0
        ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
        : "0.0";

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-800">Reviews</h1>
                <p className="mt-1 text-gray-500">Feedback and ratings from your clients.</p>
            </div>

            <div className="mb-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border bg-white p-5">
                    <p className="text-sm text-gray-500">Average Rating</p>
                    <h2 className="mt-2 text-3xl font-bold text-orange-500">★ {average}</h2>
                </div>

                <div className="rounded-xl border bg-white p-5">
                    <p className="text-sm text-gray-500">Total Reviews</p>
                    <h2 className="mt-2 text-3xl font-bold">{reviews.length}</h2>
                </div>

                <div className="rounded-xl border bg-white p-5">
                    <p className="text-sm text-gray-500">Five Star Reviews</p>
                    <h2 className="mt-2 text-3xl font-bold">
                        {reviews.filter(r => r.rating === 5).length}
                    </h2>
                </div>
            </div>

            <div className="space-y-4">
                {reviews.map(review => (
                    <div key={review._id} className="rounded-2xl border bg-white p-6">
                        <div className="flex flex-col justify-between gap-3 sm:flex-row">
                            <div>
                                <h2 className="font-semibold">{review.client}</h2>
                                <p className="mt-1 text-sm text-gray-500">
                                    {review.project} · {new Date(review.createdAt).toLocaleDateString("en-IN")}
                                </p>
                            </div>

                            <span className="text-lg text-orange-500">
                                {"★".repeat(review.rating)}
                                {"☆".repeat(5 - review.rating)}
                            </span>
                        </div>

                        <p className="mt-4 text-sm leading-6 text-gray-600">{review.comment}</p>
                    </div>
                ))}
            </div>

            {reviews.length === 0 && (
                <div className="rounded-2xl border bg-white p-12 text-center">
                    <div className="text-4xl text-orange-400">☆</div>
                    <h2 className="mt-4 text-lg font-semibold text-gray-800">No Reviews Yet</h2>
                    <p className="mt-2 text-sm text-gray-500">
                        Client feedback and ratings will appear here after you complete your projects.
                    </p>
                </div>
            )}
        </div>
    );
}

export default FreelancerReviews;
