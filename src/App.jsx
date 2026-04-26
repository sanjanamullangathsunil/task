import { AuthProvider }     from "./context/AuthContext";
import { TaskProvider }     from "./context/TaskContext";
import ProtectedRoute       from "./components/ProtectedRoute";
import Dashboard            from "./pages/Dashboard";

export default function App() {
  return (
    <AuthProvider>
      <TaskProvider>
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      </TaskProvider>
    </AuthProvider>
  );
}