import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/api";

function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const [logindata, setformdata] = useState({
    role: "",
    email: "",
    password: ""
  });

  async function handlesubmit(event) {
    event.preventDefault();

    try {
      const response = await API.post("/api/users/login", logindata);

      if (response.data.success === true) {
        alert(`${response.data.role} login successful!`);

        if (response.data.role === "client") {
          navigate("/client/dashboard");
        }
        else if (response.data.role === "freelancer") {
          navigate("/freelancer/dashboard");
        }
        else if (response.data.role === "admin") {
          navigate("/admin/dashboard");
        }
      }

    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
      console.log(error);
    }
  }

  function handleChange(e) {
    setformdata({
      ...logindata,
      [e.target.name]: e.target.value
    });
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">

        <h1 className="text-2xl font-bold text-red-500 text-center mb-6">
          Welcome To Collabio..!
        </h1>

        <form onSubmit={handlesubmit}>

          <label className="block mb-2">Role</label>
          <select name="role" value={logindata.role} onChange={handleChange} required className="w-full border p-2 rounded mb-4">
            <option value="">Select Role</option>
            <option value="client">Client</option>
            <option value="freelancer">Freelancer</option>
            <option value="admin">Admin</option>
          </select>

          <label className="block mb-2">Email</label>
          <input type="email" name="email" value={logindata.email} onChange={handleChange} placeholder="Enter your email" required className="w-full border p-2 rounded mb-4" />

          <label className="block mb-2">Password</label>
          <input type={showPassword ? "text" : "password"} name="password" value={logindata.password} onChange={handleChange} placeholder="Enter your password" required minLength={8} className="w-full border p-2 rounded mb-2" />

          <label className="flex items-center gap-2 mb-4">
            <input type="checkbox" checked={showPassword} onChange={() => setShowPassword(!showPassword)} />
            Show Password
          </label>

          <button type="submit" className="w-full bg-red-500 text-white p-2 rounded hover:bg-red-600">Login</button>

        </form>

        <p className="text-center mt-5 text-sm text-gray-500">
          Don't have an account? <a href="/register" className="text-red-500 font-semibold">Sign up</a>
        </p>

      </div>
    </div>
  );
}

export default Login;
