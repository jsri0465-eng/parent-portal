import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getChildDetails } from "../mockApi";

export default function Child() {
  const { childId } = useParams();
  const navigate = useNavigate();
  const [child, setChild] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }

    (async () => {
      try {
        const data = await getChildDetails(token, childId);
        setChild(data);
      } catch (err) {
        setError(err.message || "Failed to load child");
      }
    })();
  }, [childId, navigate]);

  return (
    <div style={{ maxWidth: 500, margin: "40px auto" }}>
      <button onClick={() => navigate("/dashboard")}>← Back</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {child && (
        <>
          <h2 style={{ marginTop: 12 }}>{child.name}</h2>
          <p><b>Class:</b> {child.className}</p>
          <p><b>Grade:</b> {child.grade}</p>
        </>
      )}
    </div>
  );
}