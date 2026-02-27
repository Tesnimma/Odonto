import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register/Register";
import Dashboard from "./pages/Dashboard";
import LanguageSwitcher from "./components/LanguageSwitcher/LanguageSwitcher";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div style={{ position: "fixed", top: 12, right: 12, zIndex: 1000 }}>
          <LanguageSwitcher />
        </div>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
