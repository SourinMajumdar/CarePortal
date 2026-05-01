import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export default function ProtectedRoute({ children }: any) {
  const { user, loading } = useAuthStore();

  if (loading) return <div>Loading...</div>;

  if (!user) return <Navigate to="/" />;

  return children;
}