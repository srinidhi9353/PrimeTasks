import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
import TasksPage from "./pages/TasksPage";
import AdminPage from "./pages/AdminPage";

function AppRouter() {
  const { user } = useAuth();
  return (
    <Routes>
      {/* Public */}
      <Route path="/auth" element={user ? <Navigate to="/dashboard" replace /> : <AuthPage />} />

      {/* Protected Dashboard shell */}
      <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>}>
        <Route index element={<Navigate to="/dashboard" replace />} />
      </Route>

      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>}>
        <Route index element={<TasksPage />} />
      </Route>

      <Route path="/tasks" element={<ProtectedRoute><Dashboard /></ProtectedRoute>}>
        <Route index element={<TasksPage />} />
      </Route>

      <Route path="/admin" element={<ProtectedRoute adminOnly><Dashboard /></ProtectedRoute>}>
        <Route index element={<AdminPage />} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to={user ? "/dashboard" : "/auth"} replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#1e293b",
              color: "#f1f5f9",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "12px",
              fontSize: "14px",
            },
            success: { iconTheme: { primary: "#22d07a", secondary: "#1e293b" } },
            error: { iconTheme: { primary: "#ff4f6a", secondary: "#1e293b" } },
          }}
        />
        <AppRouter />
      </BrowserRouter>
    </AuthProvider>
  );
}
