type Patient = {
  id: number;
  name: string;
  age: number;
  condition: string;
  gender: string;
  phone: string;
  patientSince: string;
};

export default function PatientTable({
  patients,
  onRowClick,
}: {
  patients: Patient[];
  onRowClick?: (p: Patient) => void;
}) {
  return (
    <div style={styles.wrapper}>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Patient</th>
            <th style={styles.th}>Age</th>
            <th style={styles.th}>Gender</th>
            <th style={styles.th}>Condition</th>
            <th style={styles.th}>Phone</th>
            <th style={styles.th}>Since</th>
          </tr>
        </thead>

        <tbody>
          {patients.map((p) => (
            <tr
              key={p.id}
              style={styles.row}
              onClick={() => onRowClick && onRowClick(p)}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#f8fafc";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              {/* Patient */}
              <td style={styles.td}>
                <div style={styles.patientCell}>
                  <div style={styles.avatar}>
                    {p.name.charAt(0)}
                  </div>
                  <div>
                    <p style={styles.name}>{p.name}</p>
                    <p style={styles.id}>ID: {p.id}</p>
                  </div>
                </div>
              </td>

              {/* Age */}
              <td style={styles.td}>{p.age}</td>

              {/* Gender */}
              <td style={styles.td}>
                <span style={styles.gender}>{p.gender}</span>
              </td>

              {/* Condition */}
              <td style={styles.td}>{p.condition}</td>

              {/* Phone */}
              <td style={styles.td}>{p.phone}</td>

              {/* Since */}
              <td style={styles.td}>
                {new Date(p.patientSince).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const styles: any = {
  wrapper: {
    background: "#ffffff",
    borderRadius: "16px",
    border: "1px solid #dbe3ee",
    overflow: "hidden",
    boxShadow: "0 1px 2px rgba(15,23,42,0.04)",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  th: {
    textAlign: "left",
    fontSize: "13px",
    color: "#64748b",
    padding: "20px",
    borderBottom: "1px solid #dbe3ee",
    fontWeight: 600,
    background: "#f8fafc",
  },

  td: {
    padding: "20px",
    borderBottom: "1px solid #e2e8f0",
    fontSize: "15px",
    whiteSpace: "nowrap",
    color: "#374151",
  },

  row: {
    transition: "background 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    cursor: "pointer",
  },

  patientCell: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
  },

  avatar: {
    width: "44px",
    height: "44px",
    borderRadius: "12px",
    background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "16px",
    fontWeight: 600,
    flexShrink: 0,
    boxShadow: "0 2px 4px rgba(99, 102, 241, 0.2)",
  },

  name: {
    fontWeight: 600,
    fontSize: "15px",
    color: "#1e293b",
  },

  id: {
    fontSize: "13px",
    color: "#64748b",
  },

  gender: {
    background: "#f1f5f9",
    padding: "6px 12px",
    borderRadius: "8px",
    fontSize: "13px",
    color: "#374151",
    fontWeight: 500,
  },
};