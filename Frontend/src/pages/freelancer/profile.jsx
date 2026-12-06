
import { useState } from "react";

function FreelancerProfile() {
    const [profile, setProfile] = useState({
        name: "",
        email: "",
        phone: "",
        skills: "",
        experience: "",
        portfolio: "",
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
                <p className="mt-1 text-gray-500">Manage your professional information and showcase your skills.</p>
            </div>

            <div className="grid gap-6 xl:grid-cols-3">
                <div className="rounded-2xl border bg-white p-6 text-center h-fit">
                    <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-red-100 text-3xl font-bold text-red-600">
                        {profile.name ? profile.name.charAt(0).toUpperCase() : "F"}
                    </div>
                    <h2 className="mt-4 text-lg font-semibold text-gray-800">{profile.name || "Your Name"}</h2>
                    <p className="mt-1 text-sm text-gray-500">Freelancer Account</p>
                    <div className="mt-6 border-t pt-5 text-left">
                        <p className="text-sm text-gray-500">Profile Information</p>
                        <p className="mt-2 text-sm text-gray-700">Add your details to build your professional profile.</p>
                    </div>
                </div>

                <div className="rounded-2xl border bg-white p-6 md:p-8 xl:col-span-2">
                    <h2 className="mb-6 text-lg font-semibold text-gray-800">Personal Information</h2>

                    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
                        <label className="text-sm font-medium text-gray-700">
                            Full Name
                            <input name="name" value={profile.name} onChange={handleChange} placeholder="Enter your full name" required className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-red-500" />
                        </label>

                        <label className="text-sm font-medium text-gray-700">
                            Email Address
                            <input name="email" type="email" value={profile.email} onChange={handleChange} placeholder="Enter your email" required className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-red-500" />
                        </label>

                        <label className="text-sm font-medium text-gray-700">
                            Phone Number
                            <input name="phone" type="tel" value={profile.phone} onChange={handleChange} placeholder="Enter phone number" className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-red-500" />
                        </label>

                        <label className="text-sm font-medium text-gray-700">
                            Experience
                            <input name="experience" value={profile.experience} onChange={handleChange} placeholder="e.g. 1 year" className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-red-500" />
                        </label>

                        <label className="text-sm font-medium text-gray-700 sm:col-span-2">
                            Skills
                            <input name="skills" value={profile.skills} onChange={handleChange} placeholder="e.g. React, JavaScript, Node.js" className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-red-500" />
                        </label>

                        <label className="text-sm font-medium text-gray-700 sm:col-span-2">
                            Portfolio URL
                            <input name="portfolio" type="url" value={profile.portfolio} onChange={handleChange} placeholder="https://yourportfolio.com" className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-red-500" />
                        </label>

                        <label className="text-sm font-medium text-gray-700 sm:col-span-2">
                            Location
                            <input name="location" value={profile.location} onChange={handleChange} placeholder="Enter your location" className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-red-500" />
                        </label>

                        <label className="text-sm font-medium text-gray-700 sm:col-span-2">
                            About Me
                            <textarea name="about" value={profile.about} onChange={handleChange} rows="5" placeholder="Tell clients about yourself and your experience..." className="mt-2 w-full rounded-lg border p-3 outline-none focus:border-red-500 resize-none" />
                        </label>

                        <div className="flex justify-end sm:col-span-2">
                            <button type="submit" className="rounded-lg bg-red-600 px-7 py-3 font-semibold text-white hover:bg-red-700 transition">
                                Save Changes
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default FreelancerProfile;
