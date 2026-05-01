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
    background: "#fff",
    borderRadius: "12px",
    border: "1px solid #e5e7eb",
    overflow: "hidden",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  th: {
    textAlign: "left",
    fontSize: "12px",
    color: "#64748b",
    padding: "14px",
    borderBottom: "1px solid #e5e7eb",
  },

  td: {
    padding: "16px", // increased spacing ✔
    borderBottom: "1px solid #f1f5f9",
    fontSize: "14px",
    whiteSpace: "nowrap",
  },

  row: {
    transition: "background 0.2s ease",
    cursor: "pointer",
  },

  patientCell: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  avatar: {
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    background: "#6366f1",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
    fontWeight: 600,
  },

  name: {
    fontWeight: 600,
    fontSize: "14px",
  },

  id: {
    fontSize: "12px",
    color: "#64748b",
  },

  gender: {
    background: "#f1f5f9",
    padding: "5px 10px",
    borderRadius: "6px",
    fontSize: "12px",
    color: "#334155",
  },
};