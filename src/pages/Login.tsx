import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";

import {
  doc,
  getDoc,
} from "firebase/firestore";

import {
  auth,
  db,
} from "../services/firebase";

import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

import {
  Mail,
  Lock,
  Loader2,
  HeartPulse,
  Eye,
  EyeOff,
} from "lucide-react";

import ProfileModal from "../components/ProfileModal";

const getAuthErrorMessage = (errorCode: string) => {
  switch (errorCode) {
    case "auth/invalid-credential":
      return "Invalid email or password";

    case "auth/user-not-found":
      return "No account found with this email";

    case "auth/wrong-password":
      return "Incorrect password";

    default:
      return "Something went wrong. Please try again.";
  }
};

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);

  const { setUser, loading, setLoading } = useAuthStore();

  const navigate = useNavigate();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = userCredential.user;

      setUser(user);

      const profileDoc = await getDoc(
        doc(db, "doctors", user.uid)
      );

      if (profileDoc.exists()) {
        navigate("/dashboard");

      } else {
        setShowProfileModal(true);
      }

    } catch (err: any) {
      setError(getAuthErrorMessage(err.code));

    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div style={styles.container}>
        <div style={styles.card}>

          {/* Header */}
          <div style={styles.header}>
            <div style={styles.iconBox}>
              <HeartPulse size={20} color="#4f46e5" />
            </div>

            <h1 style={styles.title}>CarePortal</h1>

            <p style={styles.subtitle}>
              Sign in to your dashboard
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleAuth} style={styles.form}>

            {/* Email */}
            <div style={styles.field}>
              <label style={styles.label}>Email</label>

              <div style={styles.inputWrapper}>
                <Mail size={16} color="#94a3b8" style={styles.icon} />

                <input
                  type="email"
                  required
                  value={email}
                  placeholder="johndoe@xyz.com"
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  style={styles.input}
                />
              </div>
            </div>

            {/* Password */}
            <div style={styles.field}>
              <label style={styles.label}>Password</label>

              <div style={styles.inputWrapper}>
                <Lock size={16} color="#94a3b8" style={styles.icon} />

                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  placeholder="••••••••"
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  style={styles.input}
                />

                <span
                  onClick={() => setShowPassword(!showPassword)}
                  style={styles.eyeIcon}
                >
                  {showPassword ? (
                    <Eye size={16} color="#64748b" />
                  ) : (
                    <EyeOff size={16} color="#64748b" />
                  )}
                </span>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div style={styles.errorBox}>
                {error}
              </div>
            )}

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              style={styles.button}
            >
              {loading ? (
                <Loader2 size={16} />
              ) : (
                "Sign In"
              )}
            </button>

          </form>

          {/* Footer */}
          <p style={styles.toggleText}>
            Having trouble accessing your account?

            <br />

            Contact your hospital administrator.
          </p>

        </div>
      </div>

      {showProfileModal && (
        <ProfileModal
          onClose={() => navigate("/dashboard")}
        />
      )}
    </>
  );
}

/* ---------------- STYLES ---------------- */

const styles: any = {
  container: {
    position: "fixed",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f8fafc",
  },

  card: {
    width: "100%",
    maxWidth: "380px",
    background: "#fff",
    padding: "28px",
    borderRadius: "14px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
  },

  header: {
    textAlign: "center",
    marginBottom: "24px",
  },

  iconBox: {
    width: "42px",
    height: "42px",
    background: "#eef2ff",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 12px",
  },

  title: {
    fontSize: "25px",
    fontWeight: 700,
  },

  subtitle: {
    fontSize: "13px",
    color: "#64748b",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },

  field: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },

  label: {
    fontSize: "11px",
    fontWeight: 600,
    color: "#64748b",
  },

  inputWrapper: {
    position: "relative",
  },

  icon: {
    position: "absolute",
    left: "10px",
    top: "50%",
    transform: "translateY(-50%)",
  },

  input: {
    width: "100%",
    padding: "10px 10px 10px 32px",
    borderRadius: "8px",
    border: "1px solid #e2e8f0",
    fontSize: "14px",
    outline: "none",
  },

  eyeIcon: {
    position: "absolute",
    right: "10px",
    top: "50%",
    transform: "translateY(-50%)",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
  },

  button: {
    height: "40px",
    background: "#4f46e5",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: 500,
  },

  toggleText: {
    marginTop: "18px",
    textAlign: "center",
    fontSize: "12px",
    color: "#64748b",
    lineHeight: 1.6,
  },

  errorBox: {
    background: "#fee2e2",
    color: "#b91c1c",
    padding: "8px 10px",
    borderRadius: "6px",
    fontSize: "12px",
    textAlign: "center",
  },
};