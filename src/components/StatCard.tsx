type Props = {
    title: string;
    value: string | number;
    subtitle?: string;
  };
  
  export default function StatCard({ title, value, subtitle }: Props) {
    return (
      <div style={styles.card}>
        <p style={styles.title}>{title}</p>
        <h2 style={styles.value}>{value}</h2>
        {subtitle && <p style={styles.subtitle}>{subtitle}</p>}
      </div>
    );
  }
  
  const styles: any = {
    card: {
      flex: 1,
      background: "#fff",
      padding: "16px",
      borderRadius: "12px",
      border: "1px solid #e5e7eb",
      boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
    },
  
    title: {
      fontSize: "13px",
      color: "#64748b",
      marginBottom: "6px",
    },
  
    value: {
      fontSize: "22px",
      fontWeight: 700,
      color: "#0f172a",
    },
  
    subtitle: {
      fontSize: "12px",
      color: "#16a34a",
      marginTop: "6px",
    },
  };