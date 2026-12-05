
import AdminSidebar from "../../components/AdminSidebar";

function AdminDashboard() {
    return (
        <div className="min-h-screen bg-gray-100 flex">
            <AdminSidebar />

            <main className="flex-1 p-6 md:p-10">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-800">Overview</h2>
                    <p className="text-gray-500 mt-1">Manage your Collabio platform.</p>
                </div>

                <div className="bg-white border rounded-2xl p-10 text-center">
                    <h3 className="text-xl font-semibold text-gray-800">Welcome to Collabio Admin!</h3>
                    <p className="text-gray-500 mt-2">Manage users and monitor the platform.</p>
                </div>
            </main>
        </div>
    );
}

export default AdminDashboard;
