import React, { useEffect, useState } from "react";

const API_URL = process.env.REACT_APP_API_URL || "/api/users";

const styles = {
  container: { fontFamily: "system-ui, sans-serif", maxWidth: 800, margin: "40px auto", padding: "0 20px" },
  heading:   { fontSize: 22, fontWeight: 800, marginBottom: 20, color: "#1a1a2e" },
  table:     { width: "100%", borderCollapse: "collapse", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", borderRadius: 8, overflow: "hidden" },
  th:        { background: "#2d6a4f", color: "#fff", padding: "12px 16px", textAlign: "left", fontSize: 13, fontWeight: 700 },
  td:        { padding: "11px 16px", fontSize: 13, borderBottom: "1px solid #e8f5e9", color: "#1a1a2e" },
  trEven:    { background: "#f0faf4" },
  trOdd:     { background: "#fff" },
  badge:     { display: "inline-block", padding: "2px 10px", borderRadius: 12, fontSize: 11, fontWeight: 700 },
  error:     { color: "#c0392b", padding: 20, background: "#fdf2f2", borderRadius: 8, border: "1px solid #e74c3c" },
  loading:   { color: "#555", padding: 20 },
};

const roleBadge = (role) => {
  const colors = { Admin: "#c0392b", Developer: "#2980b9", Designer: "#8e44ad", Manager: "#27ae60" };
  return { ...styles.badge, background: colors[role] || "#666", color: "#fff" };
};

export default function App() {
  const [users, setUsers]   = useState([]);
  const [error, setError]   = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API_URL)
      .then((r) => { if (!r.ok) throw new Error("API returned " + r.status); return r.json(); })
      .then((data) => { setUsers(data); setLoading(false); })
      .catch((e)  => { setError(e.message); setLoading(false); });
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>👥 Users</h1>
      {loading && <p style={styles.loading}>Loading...</p>}
      {error   && <p style={styles.error}>Error: {error}</p>}
      {!loading && !error && (
        <table style={styles.table}>
          <thead>
            <tr>
              {["ID", "Name", "Email", "Role"].map((h) => (
                <th key={h} style={styles.th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={u.id} style={i % 2 === 0 ? styles.trEven : styles.trOdd}>
                <td style={styles.td}>{u.id}</td>
                <td style={styles.td}>{u.name}</td>
                <td style={styles.td}>{u.email}</td>
                <td style={styles.td}><span style={roleBadge(u.role)}>{u.role}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}