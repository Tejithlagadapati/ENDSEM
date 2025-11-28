import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(r => r.json())
      .then(d => { setData(d); setLoading(false); })
      .catch(() => { setErr("Failed to load"); setLoading(false); });
  }, []);

  if (loading) return <h2>Loading...</h2>;
  if (err) return <h2>{err}</h2>;

  return (
    <div className="grid">
      {data.map(s => (
        <div className="card" key={s.id}>
          <h3>{s.name}</h3>
          <p>{s.email}</p>
          <p>{s.phone}</p>
        </div>
      ))}
    </div>
  );
}
