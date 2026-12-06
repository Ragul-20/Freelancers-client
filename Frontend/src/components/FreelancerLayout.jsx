
import { Outlet } from "react-router-dom";
import FreelancerSidebar from "./FreelancerSidebar";

function FreelancerLayout() {
    return (
        <div className="min-h-screen bg-gray-100 flex">
            <FreelancerSidebar />
            <main className="flex-1 min-w-0 p-6 md:p-10">
                <Outlet />
            </main>
        </div>
    );
}

export default FreelancerLayout;
