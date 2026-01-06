import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { verifyOtp } from "../mockApi";

export default function Otp() {
  const [otp, setOtp] = useState("");
  const [mobile, setMobile] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const m = sessionStorage.getItem("mobile");
    if (!m) navigate("/");
    else setMobile(m);
  }, [navigate]);

  const onVerify = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await verifyOtp(mobile, otp);
      localStorage.setItem("token", res.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: "40px auto" }}>
      <h2>Verify OTP</h2>
      <p>Mobile: {mobile}</p>

      <form onSubmit={onVerify}>
        <input
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="Enter OTP (try 1234)"
          style={{ width: "100%", padding: 10 }}
        />
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button disabled={loading} style={{ marginTop: 10 }}>
          {loading ? "Verifying..." : "Verify"}
        </button>
      </form>

      <button onClick={() => navigate("/")} style={{ marginTop: 10 }}>
        Back
      </button>
    </div>
  );
}