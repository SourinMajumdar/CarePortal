import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 200);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth", });
  };

  if (!visible) return null;

  return (
    <button onClick={scrollToTop} style={styles.button}>
      <ArrowUp size={20} strokeWidth={2.5} />
    </button>
  );
}

const styles: any = {
  button: {
    position: "fixed",
    right: "32px",
    bottom: "32px",
    width: "48px",
    height: "48px",
    borderRadius: "50%",
    border: "none",
    background: "#7875ae",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    boxShadow: "0 6px 18px rgba(79,70,229,0.28)",
    zIndex: 9999,
    transition: "all 0.25s ease",
  },
};