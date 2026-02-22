import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/axios";

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  const checkLogin = async () => {
    try {
      await API.get("/api/auth/me");
      setIsLoggedIn(true);
    } catch {
      setIsLoggedIn(false);
    }
  };

  useEffect(() => {
    checkLogin();
  }, []);

  const handleLogout = async () => {
    await API.post("/api/auth/logout");
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <nav className="bg-gradient-to-r from-gray-900 to-gray-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo / Brand */}
        <Link
          to="/products"
          className="text-2xl font-bold tracking-wide hover:text-gray-300 transition"
        >
          🛍 ShopEase
        </Link>

        {/* Right Side Links */}
        <div className="flex items-center space-x-6 text-sm font-medium">

          {!isLoggedIn ? (
            <>
              <Link
                to="/login"
                className="hover:text-gray-300 transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-white text-black px-4 py-1.5 rounded-lg
                           hover:bg-gray-200 transition"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/cart"
                className="hover:text-gray-300 transition"
              >
                🛒 Cart
              </Link>

              <button
                onClick={handleLogout}
                className="bg-red-500 px-4 py-1.5 rounded-lg
                           hover:bg-red-600 transition"
              >
                Logout
              </button>
            </>
          )}

        </div>
      </div>
    </nav>
  );
}

export default Navbar;