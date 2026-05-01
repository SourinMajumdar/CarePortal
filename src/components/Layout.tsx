import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, Pencil } from "lucide-react";

import { useSearchStore } from "../store/searchStore";
import { useProfileStore } from "../store/profileStore";

import ProfileModal from "./ProfileModal";

export default function Layout({ children }: any) {
  const { query, setQuery } = useSearchStore();
  const { profile } = useProfileStore();

  const [showProfileModal, setShowProfileModal] = useState(false);

  const location = useLocation();

  const isActive = (path: string) =>
    location.pathname === path;

  return (
    <>
      <div style={styles.container}>
        {/* Sidebar */}
        <div style={styles.sidebar}>
          <h2 style={styles.logo}>CarePortal</h2>

          <nav style={styles.nav}>
            <Link
              to="/dashboard"
              style={{
                ...styles.link,
                ...(isActive("/dashboard") ? styles.activeLink : {}),
              }}
            >
              Dashboard
            </Link>

            <Link
              to="/patients"
              style={{
                ...styles.link,
                ...(isActive("/patients") ? styles.activeLink : {}),
              }}
            >
              Patients
            </Link>

            <Link
              to="/analytics"
              style={{
                ...styles.link,
                ...(isActive("/analytics") ? styles.activeLink : {}),
              }}
            >
              Analytics
            </Link>
          </nav>

          {/* Footer */}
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

            <div style={styles.profileInfo}>
              <div style={styles.nameRow}>
                <p style={styles.name}>
                  {profile.name || "Dr. Sourin"}
                </p>

                <button
                  onClick={() => setShowProfileModal(true)}
                  style={styles.editButton}
                >
                  <Pencil size={13} />
                </button>
              </div>

              <p style={styles.role}>
                {profile.specialization || "General Physician"}
              </p>
            </div>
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
          </div>

          {children}
        </div>
      </div>

      {showProfileModal && (
        <ProfileModal
          onClose={() => setShowProfileModal(false)}
        />
      )}
    </>
  );
}

const styles: any = {
  container: { display: "flex", height: "100vh" },

  sidebar: {
    width: "240px",
    background: "#fff",
    borderRight: "1px solid #e5e7eb",
    padding: "24px",
    display: "flex",
    flexDirection: "column",
  },

  logo: {
    fontSize: "20px",
    fontWeight: 700,
    marginBottom: "30px",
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
  },

  avatarImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  name: { fontSize: "14px", fontWeight: 600 },

  role: {
    fontSize: "12px",
    color: "#64748b",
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

  profileInfo: {
    flex: 1,
  },

  nameRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "8px",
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
};