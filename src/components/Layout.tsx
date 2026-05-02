import { useState, useEffect, useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { auth, db } from "../services/firebase";
import { doc, getDoc } from "firebase/firestore";
import { signOut } from "firebase/auth";
import {
  HeartPulse, X, Search, Pencil, ArrowLeftFromLine,
  LogOut, LayoutDashboard, Users, BarChart3,
} from "lucide-react";

import { useSearchStore } from "../store/searchStore";
import { useProfileStore } from "../store/profileStore";
import ProfileModal from "./ProfileModal";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { query, setQuery } = useSearchStore();
  const { profile, saveProfile } = useProfileStore();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  // Grouped UI States
  const [ui, setUi] = useState({ logoutHover: false, editHover: false });
  const [modals, setModals] = useState({ profile: false, logout: false });
  const [sidebarOpen, setSidebarOpen] = useState(() => localStorage.getItem("sidebar-open") !== "false");
  const [now, setNow] = useState(new Date());

  // Timer: Single effect for all clock needs
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Memoized Date Formatting
  const dateTime = useMemo(() => ({
    date: now.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
    day: now.toLocaleDateString("en-IN", { weekday: "long" }),
    time: now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })
  }), [now]);

  useEffect(() => {
    (async () => {
      const user = auth.currentUser;
      if (!user || profile.uid) return; // Skip if no user or profile already exists
      const docSnap = await getDoc(doc(db, "doctors", user.uid));
      if (docSnap.exists()) saveProfile(docSnap.data() as any);
    })();
  }, [saveProfile, profile.uid]);

  const toggleSidebar = () => {
    setSidebarOpen(prev => {
      localStorage.setItem("sidebar-open", String(!prev));
      return !prev;
    });
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <>
      <div style={styles.container}>
        <aside style={{ ...styles.sidebar, flexBasis: sidebarOpen ? "240px" : "82px" }}>
          <div style={styles.sidebarTop}>
            {sidebarOpen ? (
              <>
                <h2 style={styles.logo}>CarePortal</h2>
                <button onClick={toggleSidebar} style={styles.toggleButtonExpanded}><ArrowLeftFromLine size={18} /></button>
              </>
            ) : (
              <button onClick={toggleSidebar} style={styles.toggleButtonCollapsed}><HeartPulse size={18} color="#4f46e5" /></button>
            )}
          </div>

          <nav style={styles.nav}>
            {[
              { to: "/dashboard", icon: <LayoutDashboard size={18} />, label: "Dashboard" },
              { to: "/patients", icon: <Users size={18} />, label: "Patients" },
              { to: "/analytics", icon: <BarChart3 size={18} />, label: "Analytics" }
            ].map(item => (
              <NavItem key={item.to} {...item} open={sidebarOpen} active={pathname === item.to} />
            ))}
          </nav>

          <div style={styles.footerSection}>
            <div style={{ ...styles.clockSection, opacity: sidebarOpen ? 1 : 0 }}>
              <p style={styles.dayText}>{dateTime.day}</p>
              <p style={styles.dateText}>{dateTime.date}</p>
              <p style={styles.timeText}>{dateTime.time}</p>
            </div>

            <div style={styles.sidebarFooter}>
              <div style={styles.avatar}>
                {profile.photo ? <img src={profile.photo} style={styles.avatarImage} alt="profile" /> : (profile.name || "S")[0]}
              </div>
              <div style={{ ...styles.profileInfo, opacity: sidebarOpen ? 1 : 0, maxWidth: sidebarOpen ? "160px" : "0px", overflow: "hidden" }}>
                <div style={styles.nameRow}>
                  <p style={styles.name}>{profile.name || "Dr. Sourin"}</p>
                  <button 
                    onClick={() => setModals(m => ({ ...m, profile: true }))}
                    onMouseEnter={() => setUi(u => ({ ...u, editHover: true }))}
                    onMouseLeave={() => setUi(u => ({ ...u, editHover: false }))}
                    style={{ ...styles.editButton, ...(ui.editHover ? styles.editButtonHover : {}) }}
                  >
                    <Pencil size={13} />
                  </button>
                </div>
                <p style={styles.role}>{profile.specialization || "General Physician"}</p>
              </div>
            </div>
          </div>
        </aside>

        <main style={styles.main}>
          <div style={styles.headerWrapper}>
            {pathname !== "/analytics" && (
              <div style={styles.searchBox}>
                <Search size={16} color="#64748b" />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search..." style={styles.searchInput} />
                {query && <button onClick={() => setQuery("")} style={styles.clearButton}><X size={16} /></button>}
              </div>
            )}
            <div style={styles.tooltipWrap}>
              <button
                onClick={() => setModals(m => ({ ...m, logout: true }))}
                onMouseEnter={() => setUi(u => ({ ...u, logoutHover: true }))}
                onMouseLeave={() => setUi(u => ({ ...u, logoutHover: false }))}
                style={{ ...styles.logoutButton, ...(ui.logoutHover ? styles.logoutButtonHover : {}) }}
              >
                <LogOut size={15} />
              </button>
              {ui.logoutHover && <div style={styles.tooltip}>Log out</div>}
            </div>
          </div>
          <div style={styles.contentArea}>{children}</div>
        </main>
      </div>

      {modals.profile && <ProfileModal onClose={() => setModals(m => ({ ...m, profile: false }))} />}

      {modals.logout && (
        <div style={styles.modalOverlay} onClick={() => setModals(m => ({ ...m, logout: false }))}>
          <div style={styles.logoutModal} onClick={e => e.stopPropagation()}>
            <p style={styles.modalText}>Are you sure you want to log out?</p>
            <div style={styles.modalActions}>
              <button onClick={() => setModals(m => ({ ...m, logout: false }))} style={styles.cancelBtn}>Cancel</button>
              <button onClick={handleLogout} style={styles.confirmBtn}>Yes, Logout</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function NavItem({ to, icon, label, open, active }: any) {
  const [hovered, setHovered] = useState(false);
  return (
    <Link
      to={to}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...styles.link,
        ...(active ? styles.activeLink : {}),
        ...(hovered && !active ? { color: "#2b156e", background: "#e0e7ff" } : {}),
      }}
    >
      <span style={styles.iconWrapper}>{icon}</span>
      {open && <span style={styles.labelWrapper}>{label}</span>}
    </Link>
  );
}

const styles: any = {
  container: {
    display: "flex",
    minHeight: "100vh", 
  },
  sidebar: {
    background: "#cbccffc5",
    borderRight: "1px solid #9d9fff6d",
    padding: "20px",
    position: "sticky",
    top: 0,
    height: "100vh", 
    flexShrink: 0,
    display: "flex",
    flexDirection: "column",
    transition: "flex-basis 0.18s cubic-bezier(0.4,0,0.2,1)",
    overflow: "hidden",
    boxShadow: "0 1px 2px rgba(15,23,42,0.04)",
  },
  sidebarTop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: "32px",
    marginBottom: "30px",
    paddingLeft: "12px", 
  },
  logo: {
    color: "#262269",
    fontSize: "20px",
    fontWeight: 700,
    margin: 0,
    whiteSpace: "nowrap",
  },
  toggleButtonExpanded: {
    border: "none",
    background: "none",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#475569",
    padding: 0,
  },
  toggleButtonCollapsed: {
    border: "none",
    background: "none",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#475569",
    padding: 0,
    width: "18px", 
    flexShrink: 0,
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  link: {
    textDecoration: "none",
    color: "#38414f",
    fontSize: "14px",
    fontWeight: 500,
    padding: "10px 12px",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    minHeight: "44px",
    transition: "background-color 0.15s ease, color 0.15s ease",
    whiteSpace: "nowrap",
  },
  activeLink: {
    background: "#6365f1ca", 
    color: "#ffffff",      
  },
  iconWrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "18px",
    flexShrink: 0,
  },
  labelWrapper: {
    lineHeight: 1,
  },
  sidebarFooter: {
    marginTop: "auto",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    paddingTop: "20px",
    paddingLeft: "0",
    borderTop: "1px solid #7577ff94",
    minHeight: "61px",
  },
  avatar: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    background: "#6366f1",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 600,
    overflow: "hidden",
    flexShrink: 0,
  },
  avatarImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  profileInfo: {
    flex: 1,
  },
  nameRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  name: {
    color: "#1e293b",
    fontSize: "13px",
    fontWeight: 600,
    margin: 0,
    whiteSpace: "nowrap",
  },
  role: {
    fontSize: "11px",
    color: "#485970",
    margin: 0,
    whiteSpace: "nowrap",
  },
  editButton: {
    border: "none",
    background: "none",
    cursor: "pointer",
    color: "#495566",
    padding: 0,
    display: "flex",
    alignItems: "center",
    transition: "all 0.5s ease",
  },
  editButtonHover: {
    transform: "scale(1.1)", 
    color: "#070829",
  },
  main: {
    flex: 1,
    position: "relative",
    background: "#fff",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
  },
  headerWrapper: {
    position: "absolute", 
    top: "24px",
    right: "24px",
    zIndex: 100,
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  searchBox: {
    width: "320px",
    background: "#fff",
    border: "1px solid #c5c5c5",
    borderRadius: "40px",
    padding: "0px 18px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    boxShadow: "0 1px 2px rgba(15,23,42,0.04)",
  },
  searchInput: {
    border: "none",
    outline: "none",
    width: "100%",
    fontSize: "14px",
    background: "transparent",
  },

  clearButton: {
    border: "none",
    background: "none",
    color: "#64748b",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 0,
    flexShrink: 0,
  },
  
  logoutButton: {
    width: "40px",
    height: "40px",
    borderRadius: "20px",
    border: "1px solid #c5c5c5",
    background: "#fff",
    cursor: "pointer",
    color: "#475569",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    boxShadow: "0 1px 2px rgba(15,23,42,0.04)",
    transition: "color 0.2s ease, background-color 0.2s ease",
  },

  logoutButtonHover: {
    color: "#f5f5f5",
    background: "#686868",
  },

  tooltipWrap: {
    position: "relative",
    display: "flex",
  },

  tooltip: {
    position: "absolute",
    top: "48px",
    left: "50%",
    transform: "translateX(-50%)",
    background: "#ffffff",
    color: "#3e3e3e",
    fontSize: "12px",
    padding: "5px 8px",
    borderRadius: "6px",
    whiteSpace: "nowrap",
    pointerEvents: "none",
    zIndex: 200,
  },
  contentArea: {
    padding: "24px", 
    flex: 1,
  },
  modalOverlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.35)",
    backdropFilter: "blur(8px)",
    WebkitBackdropFilter: "blur(8px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
  logoutModal: {
    background: "#fff",
    borderRadius: "16px",
    padding: "24px",
    width: "320px",
  },
  modalText: {
    fontSize: "14px",
    color: "#334155",
    fontWeight: 500,
  },
  modalActions: {
    marginTop: "22px",
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
  },
  cancelBtn: {
    border: "1px solid #dbe3ee",
    color: "#475569",
    background: "#fff",
    padding: "8px 16px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "13px",
    boxShadow: "0 1px 2px rgba(15,23,42,0.04)",
  },
  confirmBtn: {
    border: "none",
    background: "#ef4444",
    color: "#fff",
    padding: "8px 16px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "13px",
  },

  footerSection: {
    marginTop: "auto",
  },

  clockSection: {
    paddingLeft: "12px",
    marginBottom: "20px",
    transition:
      "opacity 0.12s ease",
  },

  dateText: {
    fontSize: "13px",
    color: "#343c47",
    margin: "2px 0 0",
  },
  dayText: {
    fontSize: "14px",
    fontWeight: 600,
    color: "#0f172a",
    margin: 0,
  },

  timeText: {
    fontSize: "18px",
    fontWeight: 700,
    color: "#0f172ab9",
    margin: "6px 0 12px",
  },
};