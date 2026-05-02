import { useState, useRef } from "react";
import {
  Calendar,
  Clock,
  CheckCircle2,
  BellDot,
  UsersRound,
  Coffee,
  UserRoundCheck,
} from "lucide-react";

type Props = {
  title: string;
  value: string | number;
  subtitle?: string;
  tooltipItems?: string[];
};

export default function StatCard({ title, value, subtitle, tooltipItems }: Props) {
  const [hovered, setHovered] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  const getIcon = () => {
    const props = { size: 25 };
    if (title === "Appointments Today" || title === "Today's Appointments") return <Calendar {...props} color="#2563eb" />;
    if (title === "Next Appointment") return <Clock {...props} color="#c98f2a" />;
    if (title === "Completed Today") return <CheckCircle2 {...props} color="#00802f" />;
    if (title === "Total Patients") return <UsersRound {...props} color="#2e2e2e" />;
    if (title === "Remaining Today" || title === "Upcoming Today") return <BellDot {...props} color="rgb(167, 20, 20)" />;
    if (title === "Today's Free Slots") return <Coffee {...props} color="#7c3aed" />;
    if (title === "Patients Seen This Week") return <UserRoundCheck {...props} color="#0f766e" />;
    return null;
  };

  const handleMouseEnter = (e: React.MouseEvent) => {
    (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 25px rgba(15, 23, 42, 0.31)";
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setHovered(true);
  };

  const handleMouseLeave = (e: React.MouseEvent) => {
    (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 8px rgba(15, 23, 42, 0.31)";
    timeoutRef.current = window.setTimeout(() => setHovered(false), 200);
  };

  return (
    <div
      style={styles.card}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {getIcon()}
      <p style={styles.title}>{title}</p>
      <h2 style={styles.value}>{value}</h2>
      {subtitle && <p style={styles.subtitle}>{subtitle}</p>}

      {tooltipItems && hovered && (
        <div
          style={styles.tooltip}
          onMouseEnter={() => timeoutRef.current && clearTimeout(timeoutRef.current)}
          onMouseLeave={() => (timeoutRef.current = window.setTimeout(() => setHovered(false), 200))}
        >
          {tooltipItems.map((slot, index) => (
            <p key={index} style={styles.tooltipItem}>{slot}</p>
          ))}
        </div>
      )}
    </div>
  );
}

const styles: any = {
  card: {
    flex: 1,
    position: "relative",
    overflow: "visible",
    background: "#fff",
    padding: "24px",
    borderRadius: "16px",
    border: "1px solid #dbe3ee",
    boxShadow: "0 2px 8px rgba(15, 23, 42, 0.31)",
    transition: "box-shadow 0.2s ease",
    cursor: "pointer",
  },
  title: {
    fontSize: "18px",
    color: "#64748b",
    margin: "12px 0 8px",
    fontWeight: 500,
  },
  value: {
    fontSize: "28px",
    fontWeight: 700,
    color: "#303439",
    margin: "0 0 4px",
  },
  subtitle: {
    fontSize: "16px",
    color: "#31872b",
    fontWeight: 500,
    margin: 0,
  },
  tooltip: {
    position: "absolute",
    top: "-3%",
    left: "90%",
    transform: "translateX(-50%)",
    marginTop: "10px",
    background: "#6c6c6cb7",
    border: "1px solid #dbe3ee",
    borderRadius: "20px",
    padding: "12px",
    boxShadow: "0 8px 20px rgba(15,23,42,0.12)",
    zIndex: 9999,
    minWidth: "70px",
    maxWidth: "200px",
  },
  tooltipItem: {
    margin: 0,
    padding: "4px 0",
    fontSize: "13px",
    color: "#ffffff",
    whiteSpace: "nowrap",
  },
};