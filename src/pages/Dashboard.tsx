import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, ChevronDown, ChevronUp, Bell } from "lucide-react";
import { notices } from "../services/notices";
import StatCard from "../components/StatCard";
import Layout from "../components/Layout";
import { appointments } from "../services/appointments";
import { getAppointmentStatus } from "../utils/getAppointmentStatus";
import { useSearchStore } from "../store/searchStore";
import ScrollToTop from "../components/ScrollToTop";

export default function Dashboard() {
  const { query } = useSearchStore();
  const [page, setPage] = useState(1);
  const [collapsed, setCollapsed] = useState(false);
  const [statsCollapsed, setStatsCollapsed] = useState(true);
  const pageSize = 8;

  const filteredAppointments = appointments.filter((a) => {
    const status = getAppointmentStatus(a.time);
    const searchableText = `${a.patient} ${a.patientId} ${a.time} ${a.type} ${status}`.toLowerCase();
    return searchableText.includes(query.toLowerCase());
  });

  const totalPages = Math.ceil(filteredAppointments.length / pageSize);
  const paginatedAppointments = filteredAppointments.slice((page - 1) * pageSize, page * pageSize);

  useEffect(() => { setPage(1); }, [query]);

  const completedAppointments = appointments.filter((a) => getAppointmentStatus(a.time) === "Completed");
  const upcomingAppointments = appointments.filter((a) => getAppointmentStatus(a.time) === "Upcoming");
  const nextAppointment = upcomingAppointments[0];
  
  // Working hours: 9 AM to 5:30 PM, Lunch: 1 PM to 3 PM, Each slot: 30 mins
  const WORK_START = 9 * 60; // 9 AM in minutes
  const LUNCH_START = 13 * 60; // 1 PM in minutes
  const LUNCH_END = 15 * 60; // 3 PM in minutes
  const WORK_END = 17.5 * 60; // 5:30 PM in minutes (1050)
  const SLOT_DURATION = 30;

  // Calculate total available slots
  // Morning: 9 AM to 1 PM, Afternoon: 3 PM to 5:30 PM

  const toMinutes = (time: string) => {
    const [clock, period] = time.split(" ");
    const [hourString, minuteString] = clock.split(":");
    let hour = Number(hourString);
    const minute = Number(minuteString);

    if (period === "PM" && hour !== 12) hour += 12;
    if (period === "AM" && hour === 12) hour = 0;

    return hour * 60 + minute;
  };

  const toDisplayTime = (minutes: number) => {
    const hour = Math.floor(minutes / 60);
    const minute = minutes % 60;

    return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
  };

  const freeSlotTimes = [] as string[];

  for (let time = WORK_START; time < WORK_END; time += SLOT_DURATION) {
    const isLunch = time >= LUNCH_START && time < LUNCH_END;
    if (isLunch) continue;

    const slotEnd = time + SLOT_DURATION;
    const isBooked = appointments.some((a) => {
      const appointmentTime = toMinutes(a.time);
      return appointmentTime >= time && appointmentTime < slotEnd;
    });

    if (!isBooked) {
      freeSlotTimes.push(toDisplayTime(time));
    }
  }

  // Calculate free slots
  const freeSlots = freeSlotTimes.length;
  const weeklyCompleted = completedAppointments.length;

  return (
    <Layout>
      <div style={styles.container}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.heading}>Dashboard</h1>
            <p style={styles.subheading}>Overview of your clinic operations</p>
          </div>
        </div>

        <div>
          <div style={styles.grid}>
            <StatCard title="Appointments Today" value={appointments.length} subtitle="Scheduled visits" />
            <StatCard title="Next Appointment" value={nextAppointment?.time || "--"} subtitle={nextAppointment?.patient || "Done for today"} />
            <StatCard title="Completed Today" value={completedAppointments.length} subtitle="Consultations done" />
            <StatCard title="Remaining Today" value={upcomingAppointments.length} subtitle="Upcoming visits" />

            <div style={{ ...styles.expandable, gridColumn: "1 / -1",
                maxHeight: statsCollapsed ? "0px" : "290px",
                opacity: statsCollapsed ? 0 : 1,
                overflow: statsCollapsed ? "hidden" : "visible",
              }}
            >
              <div style={styles.extraCards}>
                <StatCard title="Today's Free Slots" value={freeSlots} subtitle="Open consultation hours" tooltipItems={freeSlotTimes} />
                <StatCard title="Patients Seen This Week" value={weeklyCompleted} subtitle="Completed visits" />
              </div>
            </div>
          </div>

          <button
            style={styles.statsToggle}
            onClick={() => setStatsCollapsed( !statsCollapsed ) }
          >
            {statsCollapsed ? "Show more" : "Show less"}
            {" "}
            {statsCollapsed ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
          </button>
        </div>

        <div style={{ ...styles.section, minHeight: collapsed ? "unset" : "620px" }}>
          <div style={styles.sectionHeader}>
            <div style={styles.sectionDivider} />
            <h2 style={styles.sectionTitle}>Today's Appointments</h2>
            <div style={styles.headerActions}>
              {totalPages > 1 && (
                <div style={styles.pagination}>
                  <button style={styles.iconButton} disabled={page === 1} onClick={() => setPage(page - 1)}><ChevronLeft size={18} strokeWidth={2.5} /></button>
                  <span style={styles.pageText}>{page} / {totalPages}</span>
                  <button style={styles.iconButton} disabled={page === totalPages} onClick={() => setPage(page + 1)}><ChevronRight size={18} strokeWidth={2.5} /></button>
                </div>
              )}
              <button style={styles.iconButton} onClick={() => setCollapsed(!collapsed)}>
                {collapsed ? <ChevronDown size={18} strokeWidth={2.5} /> : <ChevronUp size={18} strokeWidth={2.5} />}
              </button>
            </div>
          </div>

          <div style={{ ...styles.expandable,
              maxHeight: collapsed ? "0px" : "1100px",
              opacity: collapsed ? 0 : 1,
            }}
          >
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
                {!filteredAppointments.length ? (
                  <tr>
                    <td colSpan={4} style={styles.emptyCell}>
                      <p style={styles.emptyTitle}>No matches found</p>
                      <p style={styles.emptySubtitle}>Try searching by patient name, ID, time, status, or condition</p>
                    </td>
                  </tr>
                ) : (
                  paginatedAppointments.map((a) => {
                    const status = getAppointmentStatus(a.time);
                    return (
                      <tr key={a.id}>
                        <td style={styles.appointmentCell}>{a.patient}</td>
                        <td style={styles.appointmentCell}>{a.time}</td>
                        <td style={styles.appointmentCell}>{a.type}</td>
                        <td style={styles.appointmentCell}>
                          <span style={{ ...styles.tag, ...(status === "Completed" ? styles.completedTag : styles.upcomingTag) }}>{status}</span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div style={{ ...styles.section, minHeight: "unset", marginTop: "28px" }}>
          <div style={styles.sectionHeader}><div style={styles.sectionDivider} /><h2 style={styles.sectionTitle}>Future Appointments</h2></div>
          <div style={styles.futureEmpty}><p style={styles.emptyTitle}>New appointments will appear here</p></div>
        </div>

        <div style={{ ...styles.section, minHeight: "unset", marginTop: "28px" }}>
          <div style={styles.sectionHeader}><div style={styles.sectionDivider} /><h2 style={styles.sectionTitle}>Notices</h2></div>
          <div style={styles.noticeList}>
            {notices.map((notice, index) => (
              <div key={index} style={styles.noticeRow}><Bell size={15} color="#4f46e5" /><span>{notice}</span></div>
            ))}
          </div>
        </div>
      </div>

      <ScrollToTop />
    </Layout>
  );
}

// ---------------------- STYLES -----------------------------

const styles: any = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "32px"
  },
  container: {
    padding: "32px",
    background: "#f8fafc",
    minHeight: "100vh"
  },
  heading: {
    fontSize: "35px",
    fontWeight: 700,
    color: "#1e293bd6",
    marginBottom: "8px"
  },
  subheading: {
    fontSize: "16px",
    color: "#64748b"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "20px",
  },
  section: {
    background: "#fff",
    padding: "24px",
    borderRadius: "16px",
    border: "1px solid #dbe3ee",
    boxShadow: "0 0 0 8px rgba(15,23,42,0.07), 0 0 12px rgba(15,23,42,0.2)"
  },
  sectionTitle: {
    fontSize: "18px",
    fontWeight: 600,
    color: "#1e293b",
    margin: 0
  },
  sectionHeader: {
    margin: "-24px -24px 20px",
    padding: "24px 24px 16px",
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between"
  },
  sectionDivider: {
    position: "absolute",
    left: "24px",
    right: "24px",
    bottom: 0,
    height: "1px",
    background: "#b8b8b8"
  },
  appointmentTable: {
    width: "100%",
    borderCollapse: "collapse",
    tableLayout: "fixed"
  },
  columnHeading: {
    textAlign: "left",
    fontSize: "13px",
    color: "#64748b",
    padding: "16px 20px",
    borderBottom: "1px solid #dbe3ee",
    fontWeight: 600,
    background: "#f8fafc"
  },
  appointmentCell: {
    padding: "20px",
    borderBottom: "1px solid #e2e8f0",
    fontSize: "15px",
    color: "#374151"
  },
  tag: {
    padding: "6px 12px",
    borderRadius: "8px",
    fontSize: "13px",
    fontWeight: 500
  },
  upcomingTag: {
    background: "#cee3ff",
    color: "#163a9f"
  },
  completedTag: {
    background: "#bbbbbb82",
    color: "#2f363f"
  },
  emptyCell: {
    padding: "48px 20px",
    textAlign: "center"
  },
  emptyTitle: {
    margin: 0,
    fontSize: "16px",
    fontWeight: 600,
    color: "#64748b"
  },
  emptySubtitle: {
    marginTop: "6px",
    fontSize: "13px",
    color: "#64748b"
  },
  headerActions: {
    display: "flex",
    alignItems: "center",
    gap: "12px"
  },
  pagination: {
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },
  pageText: {
    fontSize: "13px",
    fontWeight: 600,
    color: "#475569"
  },
  iconButton: {
    width: "34px",
    height: "34px",
    borderRadius: "50%",
    border: "1px solid #94a3b8",
    background: "#fff",
    color: "#334155",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    flexShrink: 0
  },
  futureEmpty: {
    padding: "12px 0",
    textAlign: "center"
  },
  noticeList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    paddingTop: "4px"
  },
  noticeRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 0",
    borderBottom: "1px solid #edf2f7",
    fontSize: "14px",
    color: "#0a1627"
  },
  statsToggle: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    marginTop: "18px",
    marginBottom: "32px",
    background: "#aeaeae71",
    border: "none",
    borderRadius: "999px",
    padding: "8px 16px",
    color: "#34383e",
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
  },
  expandable: { 
    overflow: "hidden", 
    transition: "max-height 0.35s ease, opacity 0.25s ease" 
  },
  extraCards: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "20px",
    paddingTop: "20px",
    paddingBottom: "16px",
  },
};