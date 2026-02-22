import { useState } from "react";
import { register } from "../api/authApi";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      await register(form);
      alert("Registered successfully");
      navigate("/login");
    } catch (error) {
      alert("Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center
                    bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 px-4">

      <div className="w-full max-w-md bg-white/90 backdrop-blur-md
                      rounded-2xl shadow-2xl p-8">

        <h2 className="text-3xl font-bold text-center mb-8">
          Create Account 🚀
        </h2>

        {/* Email */}
        <div className="mb-5">
          <input
            type="email"
            placeholder="Email"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            className="w-full border border-gray-300 px-4 py-3 rounded-lg
                       focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        {/* Password */}
        <div className="mb-6">
          <input
            type="password"
            placeholder="Password"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
            className="w-full border border-gray-300 px-4 py-3 rounded-lg
                       focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        {/* Register Button */}
        <button
          onClick={handleSubmit}
          className="w-full bg-black text-white py-3 rounded-lg
                     hover:bg-gray-800 transition duration-300"
        >
          Register
        </button>

        {/* Login Redirect */}
        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Register;