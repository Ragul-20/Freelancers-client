import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();

async function handleLogin(data) {
    try {
        const response = await fetch("http://localhost:5001/api/users/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (!response.ok) {
            alert(result.message);
            return;
        }

        alert(`${result.role} login successful!`);

        if (result.role === "client") {
            navigate("/client/dashboard");
        } else if (result.role === "freelancer") {
            navigate("/freelancer/dashboard");
        } else if (result.role === "admin") {
            navigate("/admin/dashboard");
        }

    } catch (error) {
        alert("Server connection failed");
    }
}
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold text-red-500 text-center mb-6">Welcome To Collabio..!</h1>

        <form onSubmit={handleSubmit(handleLogin)}>
          <label className="block mb-2">Role</label>
          <select {...register("role", { required: "Please select a role" })} className="w-full border p-2 rounded mb-2">
            <option value="">Select Role</option>
            <option value="client">Client</option>
            <option value="freelancer">Freelancer</option>
            <option value="admin">Admin</option>
          </select>
          <p className="text-red-500 text-sm mb-3">{errors.role?.message}</p>

          <label className="block mb-2">Email</label>
          <input {...register("email", { required: "Email is required", pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" } })} type="email" placeholder="Enter your email" className="w-full border p-2 rounded mb-2" />
          <p className="text-red-500 text-sm mb-3">{errors.email?.message}</p>

          <label className="block mb-2">Password</label>
          <input {...register("password", { required: "Password is required", minLength: { value: 8, message: "Password must be at least 8 characters" } })} type={showPassword ? "text" : "password"} placeholder="Enter your password" className="w-full border p-2 rounded mb-2" />
          <p className="text-red-500 text-sm mb-3">{errors.password?.message}</p>

          <label className="flex items-center gap-2 mb-4">
            <input type="checkbox" checked={showPassword} onChange={() => setShowPassword(!showPassword)} />
            Show Password
          </label>

          <button type="submit" className="w-full bg-red-500 text-white p-2 rounded hover:bg-red-600">Login</button>
        </form>

        <p className="text-center mt-5 text-sm text-gray-500">Don't have an account? <a href="/register" className="text-red-500 font-semibold">Sign up</a></p>
      </div>
    </div>
  );
}

export default Login;