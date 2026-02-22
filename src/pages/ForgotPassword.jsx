import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSendOtp = async () => {
    try {
      await API.post("/api/auth/forgot-password", { email });
      alert("OTP sent to your email");
      navigate("/reset-password", { state: { email } });
    } catch (err) {
      alert("User not found");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Forgot Password</h2>

      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <button onClick={handleSendOtp}>Send OTP</button>
    </div>
  );
}

export default ForgotPassword;