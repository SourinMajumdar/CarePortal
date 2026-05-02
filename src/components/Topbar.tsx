import { Search } from "lucide-react";

export default function Topbar() {
  return (
    <div style={styles.container}>
      {/* Search */}
      <div style={styles.searchBox}>
        <Search size={16} color="#64748b" />

        <input
          placeholder="Search patients, appointments..."
          style={styles.input}
        />
      </div>

      {/* Profile */}
      <div style={styles.profile}>
        <div style={styles.avatar}>
          S
        </div>

        <div>
          <p style={styles.name}>Dr. Sourin</p>
          <p style={styles.role}>General Physician</p>
        </div>
      </div>
    </div>
  );
}

const styles: any = {
  container: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
  },

  searchBox: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "#fff",
    border: "1px solid #dbe3ee",
    borderRadius: "24px",
    padding: "10px 18px",
    width: "320px",
    boxShadow: "0 1px 2px rgba(15,23,42,0.04)",
  },

  input: {
    border: "none",
    outline: "none",
    width: "100%",
    fontSize: "14px",
  },

  profile: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    cursor: "pointer",
  },

  avatar: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    background: "#6366f1",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 600,
  },

  name: {
    fontSize: "14px",
    fontWeight: 600,
  },

  role: {
    fontSize: "12px",
    color: "#64748b",
  },
};