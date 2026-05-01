import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { auth, db } from "../services/firebase";
import { doc, getDoc } from "firebase/firestore";
import { signOut } from "firebase/auth";

import {
  HeartPulse,
  Search,
  Pencil,
  Menu,
  ArrowLeftFromLine,
  LogOut,
  LayoutDashboard,
  Users,
  BarChart3,
} from "lucide-react";

import { useSearchStore } from "../store/searchStore";
import { useProfileStore } from "../store/profileStore";

import ProfileModal from "./ProfileModal";

export default function Layout({ children }: any) {
  const { query, setQuery } = useSearchStore();
  const { profile, saveProfile } = useProfileStore();

  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const [sidebarOpen, setSidebarOpen] = useState(
    localStorage.getItem("sidebar-open") !== "false"
  );

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const loadProfile = async () => {
      const user =
        auth.currentUser;

      if (!user) return;

      const docSnap =
        await getDoc(
          doc(
            db,
            "doctors",
            user.uid
          )
        );

      if (docSnap.exists()) {
        saveProfile(
          docSnap.data() as any
        );
      }
    };

    loadProfile();

  }, []);

  const isActive = (path: string) => location.pathname === path;
  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <>
      <div style={styles.container}>
        {/* Sidebar */}
        <div
          style={{
            ...styles.sidebar,
            width: sidebarOpen ? "240px" : "82px",
          }}
        >
          <div style={styles.sidebarTop}>

            {sidebarOpen && (
              <div style={styles.logoWrap}>
                <HeartPulse
                  size={18}
                  color="#4f46e5"
                />

                <h2 style={styles.logo}>
                  CarePortal
                </h2>
              </div>
            )}

            <button
              onClick={() => {
                const next = !sidebarOpen;

                setSidebarOpen(next);

                localStorage.setItem(
                  "sidebar-open",
                  String(next)
                );
              }}
              style={styles.toggleButton}
            >
              {sidebarOpen ? (
                <ArrowLeftFromLine size={18} />
              ) : (
                <HeartPulse
                  size={18}
                  color="#4f46e5"
                />
              )}
            </button>
          </div>

          <nav style={styles.nav}>
            <NavItem
              to="/dashboard"
              icon={<LayoutDashboard size={16} />}
              label="Dashboard"
              open={sidebarOpen}
              active={isActive("/dashboard")}
            />

            <NavItem
              to="/patients"
              icon={<Users size={16} />}
              label="Patients"
              open={sidebarOpen}
              active={isActive("/patients")}
            />

            <NavItem
              to="/analytics"
              icon={<BarChart3 size={16} />}
              label="Analytics"
              open={sidebarOpen}
              active={isActive("/analytics")}
            />
          </nav>

          <div style={styles.sidebarFooter}>
            <div style={styles.avatar}>
              {profile.photo ? (
                <img
                  src={profile.photo}
                  style={styles.avatarImage}
                />
              ) : (
                (profile.name || "S").charAt(0)
              )}
            </div>

            {sidebarOpen && (
              <div style={styles.profileInfo}>
                <div style={styles.nameRow}>
                  <p style={styles.name}>
                    {profile.name || "Dr. Sourin"}
                  </p>

                  <button
                    onClick={() =>
                      setShowProfileModal(true)
                    }
                    style={styles.editButton}
                  >
                    <Pencil size={13} />
                  </button>
                </div>

                <p style={styles.role}>
                  {profile.specialization ||
                    "General Physician"}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Main */}
        <div style={styles.main}>
          <div style={styles.searchWrapper}>
            <div style={styles.searchBox}>
              <Search size={16} color="#64748b" />

              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search..."
                style={styles.searchInput}
              />
            </div>

            <button
              onClick={() => setShowLogoutModal(true) }
              style={styles.logoutButton}
            >
              <LogOut size={15} />
            </button>
          </div>

          {children}
        </div>
      </div>

      {showProfileModal && (
        <ProfileModal
          onClose={() =>
            setShowProfileModal(false)
          }
        />
      )}

      {showLogoutModal && (
        <div
          style={styles.modalOverlay}
          onClick={() =>
            setShowLogoutModal(false)
          }
        >
          <div
            style={styles.logoutModal}
            onClick={(e) => e.stopPropagation() }
          >
            <p style={styles.modalText}>
              Are you sure you want to log out?
            </p>

            <div style={styles.modalActions}>
              <button onClick={() => setShowLogoutModal(false) }
                style={styles.cancelBtn}
              >Cancel
              </button>

              <button
                onClick={handleLogout}
                style={styles.confirmBtn}
              >
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function NavItem({
  to,
  icon,
  label,
  open,
  active,
}: any) {
  return (
    <Link
      to={to}
      style={{
        ...styles.link,
        ...(active
          ? styles.activeLink
          : {}),
        justifyContent: "flex-start",
      }}
    >
      {icon}

      {open && label}
    </Link>
  );
}

const styles: any = {
  container: {
    display: "flex",
    height: "100vh",
  },

  sidebar: {
    background: "#fff",
    borderRight: "1px solid #e5e7eb",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    transition: "0.25s",
    overflow: "hidden",
  },

  sidebarTop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: "28px",
    marginBottom: "30px",
  },

  toggleButton: {
    border: "none",
    background: "none",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    color: "#475569",
    padding: 0,
  },

  logo: {
    fontSize: "20px",
    fontWeight: 700,
  },

  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  link: {
    textDecoration: "none",
    color: "#334155",
    fontSize: "14px",
    fontWeight: 500,
    padding: "10px 14px",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    minHeight: "40px",
    flexShrink: 0,
  },

  activeLink: {
    background: "#eef2ff",
    color: "#4338ca",
  },

  sidebarFooter: {
    marginTop: "auto",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    paddingTop: "20px",
    borderTop: "1px solid #e5e7eb",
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
    gap: "8px",
  },

  name: {
    fontSize: "14px",
    fontWeight: 600,
  },

  role: {
    fontSize: "12px",
    color: "#64748b",
  },

  editButton: {
    border: "none",
    background: "none",
    cursor: "pointer",
    color: "#64748b",
    padding: 0,
    display: "flex",
    alignItems: "center",
  },

  main: {
    flex: 1,
    position: "relative",
    background: "#f8fafc",
    overflow: "auto",
  },

  searchWrapper: {
    position: "absolute",
    top: "24px",
    right: "24px",
    zIndex: 100,
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  searchBox: {
    width: "320px",
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: "10px",
    padding: "10px 14px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },

  searchInput: {
    border: "none",
    outline: "none",
    width: "100%",
    fontSize: "14px",
    background: "transparent",
  },
  logoWrap: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  logoutButton: {
    width: "40px",
    height: "40px",
    borderRadius: "10px",
    border: "1px solid #e5e7eb",
    background: "#fff",
    color: "#475569",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  modalOverlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.35)",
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
    marginTop: "8px",
    fontSize: "13px",
    color: "#64748b",
  },

  modalActions: {
    marginTop: "22px",
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
  },

  cancelBtn: {
    border: "1px solid #e5e7eb",
    color: "#475569",
    background: "#fff",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer",
  },

  confirmBtn: {
    border: "none",
    background: "#ef4444",
    color: "#fff",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer",
  },
};