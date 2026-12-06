
import { useState } from "react";

function ClientWorkspace() {
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);

    function sendMessage(e) {
        e.preventDefault();

        if (!message.trim()) return;

        setMessages([...messages, {
            id: Date.now(),
            sender: "You",
            text: message,
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        }]);

        setMessage("");
    }

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-800">Workspace</h1>
                <p className="mt-1 text-gray-500">Communicate and collaborate with your freelancers.</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
                <div className="rounded-2xl border bg-white p-5">
                    <div className="mb-5 border-b pb-4">
                        <h2 className="font-semibold">Project Conversation</h2>
                        <p className="mt-1 text-sm text-gray-500">Your project messages will appear here.</p>
                    </div>

                    <div className="flex min-h-80 flex-col gap-4">
                        {messages.map(m => (
                            <div key={m.id} className="max-w-[80%] self-end rounded-xl bg-red-600 p-4 text-white">
                                <p className="mb-1 text-xs font-semibold">{m.sender}</p>
                                <p className="text-sm">{m.text}</p>
                                <p className="mt-2 text-right text-xs opacity-70">{m.time}</p>
                            </div>
                        ))}

                        {messages.length === 0 && (
                            <div className="flex flex-1 items-center justify-center text-center text-sm text-gray-400">
                                No messages yet. Start a conversation with your freelancer.
                            </div>
                        )}
                    </div>

                    <form onSubmit={sendMessage} className="mt-5 flex gap-2 border-t pt-5">
                        <input value={message} onChange={e => setMessage(e.target.value)} placeholder="Type your message..." className="min-w-0 flex-1 rounded-lg border p-3 outline-none focus:border-red-500" />
                        <button type="submit" className="rounded-lg bg-red-600 px-5 font-semibold text-white hover:bg-red-700">
                            Send
                        </button>
                    </form>
                </div>

                <div className="rounded-2xl border bg-white p-5">
                    <h2 className="font-semibold">Project Details</h2>

                    <div className="mt-5 space-y-4 text-sm">
                        <div>
                            <p className="text-gray-500">Project</p>
                            <p className="mt-1 font-medium">No project selected</p>
                        </div>

                        <div>
                            <p className="text-gray-500">Freelancer</p>
                            <p className="mt-1 font-medium">Not assigned</p>
                        </div>

                        <div>
                            <p className="text-gray-500">Budget</p>
                            <p className="mt-1 font-medium">-</p>
                        </div>

                        <div>
                            <p className="text-gray-500">Status</p>
                            <span className="mt-1 inline-block rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">
                                No Active Project
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ClientWorkspace;
