import {
  LayoutGrid,
  List,
} from "lucide-react";

type Props = {
  view: string;
  setView: (v: "grid" | "list") => void;
};

export default function ViewToggle({
  view,
  setView,
}: Props) {
  return (
    <div style={styles.wrapper}>
      <p style={styles.label}>
        Toggle View
      </p>

      <div style={styles.container}>
        <button
          onClick={() => setView("grid")}
          style={
            view === "grid"
              ? styles.active
              : styles.button
          }
        >
          <LayoutGrid size={16} />
        </button>

        <button
          onClick={() => setView("list")}
          style={
            view === "list"
              ? styles.active
              : styles.button
          }
        >
          <List size={16} />
        </button>
      </div>
    </div>
  );
}

const styles: any = {
  wrapper: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "20px",
  },

  label: {
    fontSize: "13px",
    fontWeight: 500,
    color: "#64748b",
  },

  container: {
    display: "flex",
    gap: "4px",
    background: "#e2e8f0",
    borderRadius: "10px",
    padding: "4px",
    border: "1px solid #dbe3ee",
    boxShadow: "0 1px 2px rgba(15,23,42,0.04)",
  },

  button: {
    width: "38px",
    height: "38px",
    border: "1px solid transparent",
    background: "transparent",
    borderRadius: "8px",
    cursor: "pointer",
    color: "#64748b",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  },

  active: {
    width: "38px",
    height: "38px",
    border: "1px solid #dbe3ee",
    background: "#c4c4c485",
    color: "#332da1",
    borderRadius: "8px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 1px 2px rgba(15,23,42,0.04)",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  },
};