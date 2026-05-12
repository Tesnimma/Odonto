import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import LanguageSwitcher from "./components/LanguageSwitcher/LanguageSwitcher";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div style={{ position: "fixed", bottom: 16, left: 16, zIndex: 1000 }}>
          <LanguageSwitcher />
        </div>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;