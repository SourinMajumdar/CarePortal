type Patient = {
  id: number;
  name: string;
  age: number;
  condition: string;
  gender: string;
};

export default function PatientCard({
  patient,
  onClick,
}: {
  patient: Patient;
  onClick?: () => void;
}) {
  return (
    <div
      style={styles.card}
      onClick={onClick}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "#b0b8c0";
        e.currentTarget.style.boxShadow = "0 4px 12px rgba(15, 23, 42, 0.08), 0 2px 4px rgba(15, 23, 42, 0.04)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "#dbe3ee";
        e.currentTarget.style.boxShadow = "0 1px 2px rgba(15,23,42,0.04)";
      }}
    >
      <div style={styles.header}>
        <div style={styles.avatar}>
          {patient.name.charAt(0)}
        </div>

        <div style={styles.info}>
          <p style={styles.name}>
            {patient.name}
          </p>

          <p style={styles.id}>
            ID: {patient.id}
          </p>

          <p style={styles.meta}>
            {patient.gender} • {patient.age}
          </p>
        </div>
      </div>

      <p style={styles.condition}>
        {patient.condition}
      </p>
    </div>
  );
}

const styles: any = {
  card: {
    padding: "20px",
    background: "#ffffff",
    borderRadius: "16px",
    border: "1px solid #dbe3ee",
    cursor: "pointer",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    boxShadow: "0 1px 2px rgba(15,23,42,0.04)",
  },

  header: {
    display: "flex",
    gap: "14px",
    alignItems: "center",
    marginBottom: "14px",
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
    fontWeight: 600,
    fontSize: "18px",
    flexShrink: 0,
    boxShadow: "0 2px 4px rgba(99, 102, 241, 0.2)",
  },

  info: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },

  name: {
    fontWeight: 600,
    fontSize: "16px",
    color: "#1e293b",
  },

  id: {
    fontSize: "13px",
    color: "#64748b",
  },

  meta: {
    fontSize: "14px",
    color: "#64748b",
  },

  condition: {
    fontSize: "15px",
    color: "#374151",
    lineHeight: 1.4,
    paddingTop: "12px",
    borderTop: "1px solid #e2e8f0",
  },
};