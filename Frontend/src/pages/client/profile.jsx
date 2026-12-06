
import { useState } from "react";

function ClientProfile() {
    const [profile, setProfile] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        location: "",
        about: ""
    });

    function handleChange(e) {
        setProfile({ ...profile, [e.target.name]: e.target.value });
    }

    function handleSubmit(e) {
        e.preventDefault();
        alert("Profile saved successfully!");
    }

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-800">My Profile</h1>
                <p className="mt-1 text-gray-500">Manage your personal and company information.</p>
            </div>

            <div className="rounded-2xl border bg-white p-6 md:p-8">
                <div className="mb-8 flex items-center gap-4">
                    <div className="grid h-16 w-16 place-items-center rounded-full bg-red-100 text-2xl font-bold text-red-600">
                        {profile.name ? profile.name.charAt(0).toUpperCase() : "C"}
                    </div>
                    <div>
                        <h2 className="text-lg font-semibold">{profile.name || "Your Name"}</h2>
                        <p className="text-sm text-gray-500">Client Account</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
                    <label className="text-sm font-medium">
                        Full Name
                        <input name="name" value={profile.name} onChange={handleChange} placeholder="Enter your name" className="mt-2 w-full rounded-lg border p-3" />
                    </label>

                    <label className="text-sm font-medium">
                        Email Address
                        <input name="email" type="email" value={profile.email} onChange={handleChange} placeholder="Enter your email" className="mt-2 w-full rounded-lg border p-3" />
                    </label>

                    <label className="text-sm font-medium">
                        Phone Number
                        <input name="phone" value={profile.phone} onChange={handleChange} placeholder="Enter your phone number" className="mt-2 w-full rounded-lg border p-3" />
                    </label>

                    <label className="text-sm font-medium">
                        Company Name
                        <input name="company" value={profile.company} onChange={handleChange} placeholder="Enter your company name" className="mt-2 w-full rounded-lg border p-3" />
                    </label>

                    <label className="text-sm font-medium sm:col-span-2">
                        Location
                        <input name="location" value={profile.location} onChange={handleChange} placeholder="Enter your location" className="mt-2 w-full rounded-lg border p-3" />
                    </label>

                    <label className="text-sm font-medium sm:col-span-2">
                        About
                        <textarea name="about" value={profile.about} onChange={handleChange} rows="4" placeholder="Tell us about yourself or your company..." className="mt-2 w-full rounded-lg border p-3" />
                    </label>

                    <div className="sm:col-span-2">
                        <button type="submit" className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700">
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default ClientProfile;
