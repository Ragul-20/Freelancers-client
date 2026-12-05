
import { useState } from "react";

function FreelancerProfile() {
    const [profile, setProfile] = useState({ name: "Priya S", email: "priya@gmail.com", phone: "9876543210", skills: "React, JavaScript, Node.js", experience: "1 year", portfolio: "https://myportfolio.com", location: "Coimbatore, Tamil Nadu", about: "Frontend developer interested in building modern web applications." });

    function handleChange(e) {
        setProfile({ ...profile, [e.target.name]: e.target.value });
    }

    function handleSubmit(e) {
        e.preventDefault();
        alert("Profile updated in this demo.");
    }

    return (
        <div>
            <div className="mb-8"><h1 className="text-2xl font-bold text-gray-800">My Profile</h1><p className="mt-1 text-gray-500">Manage your freelancer profile and professional details.</p></div>
            <div className="rounded-2xl border bg-white p-6 md:p-8">
                <div className="mb-8 flex items-center gap-4"><div className="grid h-16 w-16 place-items-center rounded-full bg-red-100 text-2xl font-bold text-red-600">P</div><div><h2 className="text-lg font-semibold">{profile.name}</h2><p className="text-sm text-gray-500">Freelancer Account</p></div></div>
                <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
                    <label className="text-sm font-medium">Full Name<input name="name" value={profile.name} onChange={handleChange} className="mt-2 w-full rounded-lg border p-3" /></label>
                    <label className="text-sm font-medium">Email Address<input name="email" type="email" value={profile.email} onChange={handleChange} className="mt-2 w-full rounded-lg border p-3" /></label>
                    <label className="text-sm font-medium">Phone Number<input name="phone" value={profile.phone} onChange={handleChange} className="mt-2 w-full rounded-lg border p-3" /></label>
                    <label className="text-sm font-medium">Experience<input name="experience" value={profile.experience} onChange={handleChange} className="mt-2 w-full rounded-lg border p-3" /></label>
                    <label className="text-sm font-medium sm:col-span-2">Skills<input name="skills" value={profile.skills} onChange={handleChange} className="mt-2 w-full rounded-lg border p-3" /></label>
                    <label className="text-sm font-medium sm:col-span-2">Portfolio URL<input name="portfolio" value={profile.portfolio} onChange={handleChange} className="mt-2 w-full rounded-lg border p-3" /></label>
                    <label className="text-sm font-medium sm:col-span-2">Location<input name="location" value={profile.location} onChange={handleChange} className="mt-2 w-full rounded-lg border p-3" /></label>
                    <label className="text-sm font-medium sm:col-span-2">About<textarea name="about" value={profile.about} onChange={handleChange} rows="4" className="mt-2 w-full rounded-lg border p-3" /></label>
                    <div className="sm:col-span-2"><button className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700">Save Changes</button></div>
                </form>
            </div>
        </div>
    );
}

export default FreelancerProfile;
