import { Navigate } from "react-router-dom";

import { useAuthStore } from "../store/authStore";

export default function ProtectedRoute({ children, }: any) {
  const { user, loading } = useAuthStore();

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loader}/>
      </div>
    );
  }

  if (!user) { return <Navigate to="/" />;}
  return children;
}

const styles: any = {
  container: {
    height: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f8fafc",
  },

  loader: {
    width: "42px",
    height: "42px",
    border: "3px solid #e2e8f0",
    borderTop: "3px solid #4f46e5",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
  },
};