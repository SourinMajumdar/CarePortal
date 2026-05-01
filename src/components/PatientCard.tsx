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
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.borderColor = "#c7d2fe";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.borderColor = "#e5e7eb";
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
    padding: "14px",
    background: "#fff",
    borderRadius: "12px",
    border: "1px solid #e5e7eb",
    cursor: "pointer",
    transition: "0.2s",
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