
import { useState } from "react";
import AdminSidebar from "../../components/AdminSidebar";

function AdminSettings() {
    const [adminName, setAdminName] = useState("");
    const [email, setEmail] = useState("");
    const [notifications, setNotifications] = useState(true);
    const [maintenance, setMaintenance] = useState(false);

    function handleSave(e) {
        e.preventDefault();
        alert("Settings saved successfully!");
    }

    return (
        <div className="flex min-h-screen bg-gray-100">
            <AdminSidebar />

            <main className="flex-1 p-6 md:p-10">
                <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-800">Settings</h2>
                    <p className="text-gray-500 mt-1">Manage your Collabio admin settings.</p>
                </div>

                <div className="bg-white border rounded-2xl p-6 mb-6">
                    <h3 className="text-lg font-semibold mb-5">Admin Profile</h3>

                    <form onSubmit={handleSave} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Admin Name</label>
                            <input type="text" value={adminName} onChange={(e) => setAdminName(e.target.value)} placeholder="Enter admin name" className="w-full border rounded-lg p-3 outline-none focus:border-red-500" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter email address" className="w-full border rounded-lg p-3 outline-none focus:border-red-500" />
                        </div>

                        <button type="submit" className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700">Save Changes</button>
                    </form>
                </div>

                <div className="bg-white border rounded-2xl p-6 mb-6">
                    <h3 className="text-lg font-semibold mb-4">Notification Settings</h3>
                    <div className="flex items-center justify-between gap-4">
                        <div>
                            <p className="font-medium text-gray-800">Email Notifications</p>
                            <p className="text-sm text-gray-500">Receive notifications about platform activities.</p>
                        </div>
                        <input type="checkbox" checked={notifications} onChange={(e) => setNotifications(e.target.checked)} className="w-5 h-5 accent-red-600" />
                    </div>
                </div>

                <div className="bg-white border rounded-2xl p-6">
                    <h3 className="text-lg font-semibold mb-4">Platform Settings</h3>
                    <div className="flex items-center justify-between gap-4">
                        <div>
                            <p className="font-medium text-gray-800">Maintenance Mode</p>
                            <p className="text-sm text-gray-500">Temporarily disable platform access for users.</p>
                        </div>
                        <input type="checkbox" checked={maintenance} onChange={(e) => setMaintenance(e.target.checked)} className="w-5 h-5 accent-red-600" />
                    </div>
                </div>
            </main>
        </div>
    );
}

export default AdminSettings;
