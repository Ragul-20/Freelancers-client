
import { useLocation, useNavigate } from "react-router-dom";

function AdminSidebar() {
    const navigate = useNavigate();
    const location = useLocation();

    const menu = [
        { name: "Overview", path: "/admin/dashboard" },
        { name: "Users", path: "/admin/users" },
        { name: "Reports", path: "/admin/reports" },
        { name: "Settings", path: "/admin/settings" }
    ];

    return (
        <aside className="w-64 min-h-screen bg-white border-r p-6 shrink-0">
            <h1 className="text-2xl font-bold text-red-600 mb-1">Collabio</h1>
            <p className="text-sm text-gray-500 mb-8">Admin Panel</p>

            <nav className="space-y-2">
                {menu.map((item) => (
                    <button
                        key={item.path}
                        onClick={() => navigate(item.path)}
                        className={`w-full text-left p-3 rounded-lg ${
                            location.pathname === item.path
                                ? "bg-red-600 text-white"
                                : "text-gray-600 hover:bg-gray-100"
                        }`}
                    >
                        {item.name}
                    </button>
                ))}
            </nav>
        </aside>
    );
}

export default AdminSidebar;
