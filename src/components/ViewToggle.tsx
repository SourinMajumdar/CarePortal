type Props = {
    view: string;
    setView: (v: "grid" | "list") => void;
  };
  
  export default function ViewToggle({ view, setView }: Props) {
    return (
      <div style={styles.container}>
        <button
          onClick={() => setView("grid")}
          style={view === "grid" ? styles.active : styles.button}
        >
          Grid
        </button>
  
        <button
          onClick={() => setView("list")}
          style={view === "list" ? styles.active : styles.button}
        >
          List
        </button>
      </div>
    );
  }
  
  const styles: any = {
    container: {
      display: "flex",
      gap: "8px",
      marginBottom: "16px",
    },
  
    button: {
      padding: "6px 12px",
      border: "1px solid #e5e7eb",
      background: "#fff",
      borderRadius: "6px",
      cursor: "pointer",
    },
  
    active: {
      padding: "6px 12px",
      border: "1px solid #4f46e5",
      background: "#4f46e5",
      color: "#fff",
      borderRadius: "6px",
      cursor: "pointer",
    },
  };