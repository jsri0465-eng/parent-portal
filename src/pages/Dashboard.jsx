import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getFamily } from "../mockApi";

export default function Dashboard() {
  const [children, setChildren] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }

    (async () => {
      try {
        const data = await getFamily(token);
        setChildren(data.children);
      } catch (err) {
        setError(err.message || "Failed to load family");
      } finally {
        setLoading(false);
      }
    })();
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    sessionStorage.removeItem("mobile");
    navigate("/");
  };

  if (loading) return <div style={{ maxWidth: 500, margin: "40px auto" }}>Loading...</div>;

  return (
    <div style={{ maxWidth: 500, margin: "40px auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>Family</h2>
        <button onClick={logout}>Logout</button>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div style={{ display: "grid", gap: 10, marginTop: 10 }}>
        {children.map((c) => (
          <button
            key={c.id}
            onClick={() => navigate(`/child/${c.id}`)}
            style={{ padding: 12, textAlign: "left" }}
          >
            {c.name} →
          </button>
        ))}
      </div>
    </div>
  );
}