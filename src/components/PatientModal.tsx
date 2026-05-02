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
    background: "rgba(0, 0, 0, 0.4)",
    backdropFilter: "blur(8px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 999,
    padding: "20px",
  },

  modal: {
    position: "relative",
    width: "100%",
    maxWidth: "520px",
    background: "#ffffff",
    borderRadius: "20px",
    padding: "32px",
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    border: "1px solid #dbe3ee",
  },

  closeButton: {
    position: "absolute",
    top: "20px",
    right: "20px",
    border: "none",
    background: "none",
    cursor: "pointer",
    color: "#94a3b8",
    padding: "8px",
    borderRadius: "8px",
    transition: "all 0.2s ease",
  },

  header: {
    display: "flex",
    alignItems: "center",
    gap: "18px",
    marginBottom: "28px",
  },

  avatar: {
    width: "60px",
    height: "60px",
    borderRadius: "16px",
    background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 600,
    fontSize: "20px",
    flexShrink: 0,
    boxShadow: "0 4px 6px rgba(99, 102, 241, 0.2)",
  },

  name: {
    margin: 0,
    fontSize: "24px",
    fontWeight: 700,
    color: "#1e293b",
  },

  id: {
    marginTop: "6px",
    fontSize: "14px",
    color: "#64748b",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "16px",
    marginBottom: "24px",
  },

  infoCard: {
    background: "#f8fafc",
    borderRadius: "16px",
    padding: "20px",
    textAlign: "center",
    border: "1px solid #dbe3ee",
    boxShadow: "0 1px 2px rgba(15,23,42,0.04)",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  },

  label: {
    fontSize: "13px",
    color: "#64748b",
    marginBottom: "6px",
    fontWeight: 500,
  },

  value: {
    fontWeight: 600,
    fontSize: "16px",
    color: "#1e293b",
  },

  infoRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginTop: "16px",
    color: "#374151",
    fontSize: "15px",
    padding: "12px 0",
    borderTop: "1px solid #e2e8f0",
  },
};