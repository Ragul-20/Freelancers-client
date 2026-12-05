
import { useState } from "react";

function ClientWorkspace() {
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([{ id: 1, sender: "Priya S", text: "Hello! I have started working on your project.", time: "10:30 AM" }, { id: 2, sender: "You", text: "Great! Please share the first update when ready.", time: "10:35 AM" }]);

    function sendMessage(e) {
        e.preventDefault();
        if (!message.trim()) return;
        setMessages([...messages, { id: Date.now(), sender: "You", text: message, time: "Now" }]);
        setMessage("");
    }

    return (
        <div>
            <div className="mb-8"><h1 className="text-2xl font-bold text-gray-800">Workspace</h1><p className="mt-1 text-gray-500">Communicate and collaborate with your freelancers.</p></div>
            <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
                <div className="rounded-2xl border bg-white p-5">
                    <div className="mb-5 border-b pb-4"><h2 className="font-semibold">E-commerce Website</h2><p className="mt-1 text-sm text-gray-500">Conversation with Priya S</p></div>
                    <div className="flex min-h-80 flex-col gap-4">{messages.map(m => <div key={m.id} className={`max-w-[80%] rounded-xl p-4 ${m.sender === "You" ? "self-end bg-red-600 text-white" : "self-start bg-gray-100 text-gray-800"}`}><p className="mb-1 text-xs font-semibold">{m.sender}</p><p className="text-sm">{m.text}</p><p className="mt-2 text-right text-xs opacity-70">{m.time}</p></div>)}</div>
                    <form onSubmit={sendMessage} className="mt-5 flex gap-2 border-t pt-5"><input value={message} onChange={e => setMessage(e.target.value)} placeholder="Type your message..." className="min-w-0 flex-1 rounded-lg border p-3 outline-none focus:border-red-500" /><button className="rounded-lg bg-red-600 px-5 font-semibold text-white">Send</button></form>
                </div>
                <div className="rounded-2xl border bg-white p-5"><h2 className="font-semibold">Project Details</h2><div className="mt-5 space-y-4 text-sm"><div><p className="text-gray-500">Project</p><p className="mt-1 font-medium">E-commerce Website</p></div><div><p className="text-gray-500">Freelancer</p><p className="mt-1 font-medium">Priya S</p></div><div><p className="text-gray-500">Budget</p><p className="mt-1 font-medium">₹12,000</p></div><div><p className="text-gray-500">Status</p><span className="mt-1 inline-block rounded-full bg-orange-100 px-3 py-1 text-xs text-orange-700">In Progress</span></div></div></div>
            </div>
        </div>
    );
}

export default ClientWorkspace;
