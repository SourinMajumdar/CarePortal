type Patient = {
  id: number;
  name: string;
  age: number;
  condition: string;
  gender: string;
};

export default function PatientCard({ patient }: { patient: Patient }) {
  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <div style={styles.avatar}>
          {patient.name.charAt(0)}
        </div>

        <div style={styles.info}>
          {/* Name */}
          <p style={styles.name}>{patient.name}</p>

          {/* ID (no #) */}
          <p style={styles.id}>ID: {patient.id}</p>

          {/* Gender + Age */}
          <p style={styles.meta}>
            {patient.gender} • {patient.age}
          </p>
        </div>
      </div>

      {/* Condition */}
      <p style={styles.condition}>{patient.condition}</p>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const styles: any = {
  card: {
    padding: "14px",
    background: "#fff",
    borderRadius: "12px",
    border: "1px solid #e5e7eb",
  },

  header: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
    marginBottom: "10px",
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
    fontWeight: 600,
  },

  info: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
  },

  name: {
    fontWeight: 600,
    fontSize: "14px",
    color: "#0f172a",
  },

  id: {
    fontSize: "12px",
    color: "#94a3b8",
  },

  meta: {
    fontSize: "12px",
    color: "#64748b",
  },

  condition: {
    fontSize: "13px",
  },
};