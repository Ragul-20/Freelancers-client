
import { Outlet } from "react-router-dom";
import ClientSidebar from "./ClientSidebar";

function ClientLayout() {
    return (
        <div className="min-h-screen bg-gray-100 flex">
            <ClientSidebar />
            <main className="flex-1 min-w-0 p-6 md:p-10">
                <Outlet />
            </main>
        </div>
    );
}

export default ClientLayout;
