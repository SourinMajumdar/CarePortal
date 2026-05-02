import Layout from "../components/Layout";
import StatCard from "../components/StatCard";
import { usePatientStore } from "../store/patientStore";
import { appointments } from "../services/appointments";
import { getAppointmentStatus } from "../utils/getAppointmentStatus";
import ScrollToTop from "../components/ScrollToTop";
import {
  PieChart,
  Pie,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

type ChartItem = {
  name: string;
  value: number;
};

const COLORS = ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

export default function Analytics() {
  const { patients } = usePatientStore();

  const completed = appointments.filter(
    (a) => getAppointmentStatus(a.time) === "Completed"
  );
  const upcoming = appointments.filter(
    (a) => getAppointmentStatus(a.time) === "Upcoming"
  );

  const male = patients.filter((p) => p.gender === "Male").length;
  const female = patients.filter((p) => p.gender === "Female").length;
  const other = patients.filter((p) => p.gender === "Other").length;

  const genderData: ChartItem[] = [
    { name: "Male", value: male },
    { name: "Female", value: female },
    { name: "Other", value: other },
  ];

  const ageData = [
    { name: "20-30", value: patients.filter((p) => p.age <= 30).length },
    { name: "31-40", value: patients.filter((p) => p.age > 30 && p.age <= 40).length },
    { name: "41-50", value: patients.filter((p) => p.age > 40 && p.age <= 50).length },
    { name: "51+", value: patients.filter((p) => p.age > 50).length },
  ];

  const conditionNames = [...new Set(patients.map((p) => p.condition))];
  const conditionData = conditionNames.map((condition) => ({
    name: condition,
    value: patients.filter((p) => p.condition === condition).length,
  }));

  const years = [...new Set(patients.map((p) => p.patientSince.slice(0, 4)))];
  const growthData = years.map((year) => ({
    name: year,
    value: patients.filter((p) => p.patientSince.startsWith(year)).length,
  }));

  return (
    <Layout>
      <div style={styles.container}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Analytics Dashboard</h1>
            <p style={styles.subtitle}>Comprehensive insights into patient data and clinic performance</p>
          </div>
        </div>
        <div style={styles.kpiSection}>
          <h2 style={styles.sectionTitle}>Key Metrics</h2>
          <div style={styles.kpiGrid}>
            <StatCard title="Total Patients" value={String(patients.length)} subtitle="Registered patients" />
            <StatCard title="Today's Appointments" value={String(appointments.length)} subtitle="Scheduled visits" />
            <StatCard title="Completed Today" value={String(completed.length)} subtitle="Consultations done" />
            <StatCard title="Upcoming Today" value={String(upcoming.length)} subtitle="Remaining visits" />
          </div>
        </div>
        <div style={styles.chartsSection}>
          <h2 style={styles.sectionTitle}>Patient Demographics</h2>
          <div style={styles.chartsGrid}>
            <div style={styles.chartCard}>
              <div style={styles.chartHeader}>
                <h3 style={styles.chartTitle}>Gender Distribution</h3>
                <p style={styles.chartSubtitle}>Patient gender breakdown</p>
              </div>
              <div style={styles.chartContainer}>
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={genderData}
                      dataKey="value"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#6366f1"
                      label={({ name, percent }) => `${name} ${(percent ? (percent * 100).toFixed(0) : 0)}%`}
                    >
                      {genderData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div style={styles.chartCard}>
              <div style={styles.chartHeader}>
                <h3 style={styles.chartTitle}>Age Distribution</h3>
                <p style={styles.chartSubtitle}>Patients by age groups</p>
              </div>
              <div style={styles.chartContainer}>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={ageData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div style={styles.chartCard}>
              <div style={styles.chartHeader}>
                <h3 style={styles.chartTitle}>Condition Trends</h3>
                <p style={styles.chartSubtitle}>Most common conditions</p>
              </div>
              <div style={styles.chartContainer}>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={conditionData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div style={styles.chartCard}>
              <div style={styles.chartHeader}>
                <h3 style={styles.chartTitle}>Patient Growth</h3>
                <p style={styles.chartSubtitle}>Registration trends by year</p>
              </div>
              <div style={styles.chartContainer}>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={growthData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ScrollToTop />
    </Layout>
  );
}

const styles: any = {
  container: {
    padding: "32px 24px 24px",
    minHeight: "100vh",
  },
  grid: {
    display: "flex",
    gap: "16px",
    marginBottom: "24px",
    flexWrap: "wrap",
  },
  chart: {
    background: "#fff",
    border: "1px solid #dbe3ee",
    borderRadius: "12px",
    padding: "20px",
    marginBottom: "20px",
    overflowX: "auto",
    boxShadow: "0 1px 2px rgba(15,23,42,0.04)",
  },
  header: {
    marginBottom: "32px",
    paddingBottom: "24px",
    borderBottom: "1px solid #dbe3ee",
  },
  title: {
    fontSize: "35px",
    fontWeight: 700,
    color: "#1e293bd6",
    marginBottom: "8px",
  },
  subtitle: {
    fontSize: "16px",
    color: "#6b7280",
    margin: 0,
  },
  kpiSection: {
    marginBottom: "40px",
  },
  sectionTitle: {
    fontSize: "20px",
    fontWeight: 600,
    color: "#1f2937",
    marginBottom: "20px",
  },
  kpiGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    marginBottom: "24px",
  },
  chartsSection: {
    marginBottom: "32px",
  },
  chartsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
    gap: "24px",
  },
  chartCard: {
    background: "#fff",
    border: "1px solid #dbe3ee",
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 1px 2px rgba(15,23,42,0.04)",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    cursor: "pointer",
  },
  chartHeader: {
    marginBottom: "20px",
  },
  chartTitle: {
    fontSize: "18px",
    fontWeight: 600,
    color: "#1f2937",
    marginBottom: "4px",
  },
  chartSubtitle: {
    fontSize: "14px",
    color: "#6b7280",
    margin: 0,
  },
  chartContainer: {
    width: "100%",
    height: "280px",
  },
};