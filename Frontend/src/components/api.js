
import axios from "axios";

const apiUrl = import.meta.env.VITE_API_URL?.replace(/\/+$/, "");

if (!apiUrl && !import.meta.env.DEV) {
    throw new Error("VITE_API_URL is missing in production.");
}

const API = axios.create({
    baseURL: apiUrl || "http://localhost:5001"
});

API.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default API;
