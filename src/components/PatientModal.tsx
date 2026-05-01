import { useEffect } from "react";
import { X, Phone, Calendar } from "lucide-react";

type Patient = {
  id: number;
  name: string;
  age: number;
  condition: string;
  gender: string;
  phone: string;
  patientSince: string;
};

export default function PatientModal({
  patient,
  onClose,
}: {
  patient: Patient;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEsc);

    return () =>
      window.removeEventListener("keydown", handleEsc);

  }, [onClose]);

  return (
    <div
      style={styles.overlay}
      onClick={onClose}
    >
      <div
        style={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >

        <button
          style={styles.closeButton}
          onClick={onClose}
        >
          <X size={18} />
        </button>

        <div style={styles.header}>
          <div style={styles.avatar}>
            {patient.name.charAt(0)}
          </div>

          <div>
            <h2 style={styles.name}>
              {patient.name}
            </h2>

            <p style={styles.id}>
              Patient ID: {patient.id}
            </p>
          </div>
        </div>

        <div style={styles.grid}>
          <Info label="Age" value={patient.age} />
          <Info label="Gender" value={patient.gender} />
          <Info label="Condition" value={patient.condition} />
        </div>

        <div style={styles.infoRow}>
          <Phone size={14} />

          <span>{patient.phone}</span>
        </div>

        <div style={styles.infoRow}>
          <Calendar size={14} />

          <span>
            Since{" "}
            {new Date(
              patient.patientSince
            ).toLocaleDateString()}
          </span>
        </div>

      </div>
    </div>
  );
}

function Info({
  label,
  value,
}: {
  label: string;
  value: any;
}) {
  return (
    <div style={styles.infoCard}>
      <p style={styles.label}>
        {label}
      </p>

      <p style={styles.value}>
        {value}
      </p>
    </div>
  );
}

const styles: any = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.4)",
    backdropFilter: "blur(4px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 999,
  },

  modal: {
    position: "relative",
    width: "100%",
    maxWidth: "500px",
    background: "#fff",
    borderRadius: "16px",
    padding: "28px",
  },

  closeButton: {
    position: "absolute",
    top: "18px",
    right: "18px",
    border: "none",
    background: "none",
    cursor: "pointer",
    color: "#64748b",
  },

  header: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    marginBottom: "24px",
  },

  avatar: {
    width: "52px",
    height: "52px",
    borderRadius: "50%",
    background: "#6366f1",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 600,
    fontSize: "18px",
  },

  name: {
    margin: 0,
    fontSize: "20px",
  },

  id: {
    marginTop: "4px",
    fontSize: "13px",
    color: "#64748b",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: "12px",
    marginBottom: "20px",
  },

  infoCard: {
    background: "#f8fafc",
    borderRadius: "12px",
    padding: "14px",
  },

  label: {
    fontSize: "12px",
    color: "#64748b",
    marginBottom: "4px",
  },

  value: {
    fontWeight: 600,
  },

  infoRow: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginTop: "12px",
    color: "#334155",
    fontSize: "14px",
  },
};