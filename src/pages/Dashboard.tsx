import StatCard from "../components/StatCard";
import Layout from "../components/Layout";
import { appointments } from "../services/appointments";
import { getAppointmentStatus } from "../utils/getAppointmentStatus";
import { useEffect, useState } from "react";
import { useSearchStore } from "../store/searchStore";

export default function Dashboard() {

  const [currentTime, setCurrentTime] = useState(new Date());
  const { query } = useSearchStore();

  // search filtering
  const filteredAppointments = appointments.filter((a) => {
    const status = getAppointmentStatus(a.time);
    const searchableText = `
      ${a.patient}
      ${a.patientId}
      ${a.time}
      ${a.type}
      ${status}
    `.toLowerCase();

    return searchableText.includes(
      query.toLowerCase()
    );
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const completedAppointments = appointments.filter(
    (a) => getAppointmentStatus(a.time) === "Completed"
  );

  const upcomingAppointments = appointments.filter(
    (a) => getAppointmentStatus(a.time) === "Upcoming"
  );

  const nextAppointment = upcomingAppointments[0];

  return (
    <Layout>
      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <div>
            <h1 style={styles.heading}>Dashboard</h1>
            <p style={styles.subheading}>
              Overview of your clinic operations
            </p>
          </div>

          <div style={styles.clockContainer}>
            <p style={styles.clockDate}>
              {currentTime.toLocaleDateString("en-US", {
                weekday: "short",
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </p>

            <p style={styles.clockTime}>
              {currentTime.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
        </div>

        {/* Stat Cards */}
        <div style={styles.grid}>
          <StatCard
            title="Appointments Today"
            value={appointments.length}
            subtitle="Scheduled visits"
          />

          <StatCard
            title="Next Appointment"
            value={nextAppointment?.time || "--"}
            subtitle={nextAppointment?.patient || "Done for today"}
          />

          <StatCard
            title="Completed Today"
            value={completedAppointments.length}
            subtitle="Consultations done"
          />

          <StatCard
            title="Remaining Today"
            value={upcomingAppointments.length}
            subtitle="Upcoming visits"
          />
        </div>

        {/* Appointments Table */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Today's Appointments</h2>

          <table style={styles.appointmentTable}>
            <thead>
              <tr>
                <th style={styles.columnHeading}>Patient</th>
                <th style={styles.columnHeading}>Time</th>
                <th style={styles.columnHeading}>Reason</th>
                <th style={styles.columnHeading}>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredAppointments.map((a) => {
                const status = getAppointmentStatus(a.time);

                return (
                  <tr
                    key={a.id}
                    style={styles.appointmentRow}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "#f8fafc";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "transparent";
                    }}
                  >
                    {/* Patient */}
                    <td style={styles.appointmentCell}>
                      {a.patient}
                    </td>

                    {/* Time */}
                    <td style={styles.appointmentCell}>
                      {a.time}
                    </td>

                    {/* Reason */}
                    <td style={styles.appointmentCell}>
                      {a.type}
                    </td>

                    {/* Status */}
                    <td style={styles.appointmentCell}>
                      <span
                        style={{
                          ...styles.tag,
                          ...(status === "Completed"
                            ? styles.completedTag
                            : styles.upcomingTag),
                        }}
                      >
                        {status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}

const styles: any = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },

  clockContainer: {
    textAlign: "right",
  },

  clockDate: {
    fontSize: "12px",
    color: "#64748b",
  },

  clockTime: {
    fontSize: "18px",
    fontWeight: 600,
  },
  container: {
    padding: "80px 24px 24px",
    background: "#f8fafc",
    minHeight: "100vh",
  },

  heading: {
    fontSize: "22px",
    fontWeight: 700,
  },

  subheading: {
    fontSize: "13px",
    color: "#64748b",
  },

  grid: {
    display: "flex",
    gap: "16px",
    flexWrap: "wrap",
    marginBottom: "24px",
  },

  section: {
    background: "#fff",
    padding: "16px",
    borderRadius: "12px",
    border: "1px solid #e5e7eb",
  },

  sectionTitle: {
    fontSize: "16px",
    fontWeight: 600,
    marginBottom: "16px",
  },

  appointmentTable: {
    width: "100%",
    borderCollapse: "collapse",
  },

  columnHeading: {
    textAlign: "left",
    fontSize: "12px",
    color: "#64748b",
    padding: "12px",
    borderBottom: "1px solid #e5e7eb",
  },

  appointmentRow: {
    cursor: "pointer",
    transition: "background 0.2s ease",
  },

  appointmentCell: {
    padding: "16px 12px",
    borderBottom: "1px solid #f1f5f9",
    fontSize: "14px",
  },

  tag: {
    padding: "5px 10px",
    borderRadius: "6px",
    fontSize: "12px",
    fontWeight: 500,
  },

  upcomingTag: {
    background: "#dbeafe",
    color: "#1d4ed8",
  },

  completedTag: {
    background: "#f1f5f9",
    color: "#475569",
  },
};