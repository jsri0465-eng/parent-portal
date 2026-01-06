import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { sendOtp } from "../mockApi";

export default function Login() {
  const [mobile, setMobile] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const onSendOtp = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await sendOtp(mobile);
      sessionStorage.setItem("mobile", mobile);
      navigate("/otp");
    } catch (err) {
      setError(err.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: "40px auto" }}>
      <h2>Parent Portal</h2>
      <p>Login with mobile number</p>

      <form onSubmit={onSendOtp}>
        <input
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          placeholder="10-digit mobile number"
          style={{ width: "100%", padding: 10 }}
        />
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button disabled={loading} style={{ marginTop: 10 }}>
          {loading ? "Sending..." : "Send OTP"}
        </button>
      </form>

      <p style={{ marginTop: 10 }}>Dev OTP: <b>1234</b></p>
    </div>
  );
}