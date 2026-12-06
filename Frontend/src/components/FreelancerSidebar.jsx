
import { NavLink } from "react-router-dom";

function FreelancerSidebar() {
    const menu = [
        { name: "Dashboard", path: "/freelancer/dashboard" },
        { name: "Find Projects", path: "/freelancer/projects" },
        { name: "My Proposals", path: "/freelancer/proposals" },
        { name: "Messages", path: "/freelancer/workspace" },
        { name: "Payments", path: "/freelancer/payments" },
        { name: "Reviews", path: "/freelancer/reviews" },
        { name: "My Profile", path: "/freelancer/profile" }
    ];

    return (
        <aside className="w-64 shrink-0 min-h-screen bg-white border-r p-6">
            <h1 className="text-2xl font-bold text-red-600 mb-1">Collabio</h1>
            <p className="text-sm text-gray-500 mb-8">Freelancer Panel</p>

            <nav className="space-y-2">
                {menu.map(item => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `block w-full p-3 rounded-lg transition ${
                                isActive
                                    ? "bg-red-600 text-white"
                                    : "text-gray-600 hover:bg-gray-100"
                            }`
                        }
                    >
                        {item.name}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
}

export default FreelancerSidebar;
