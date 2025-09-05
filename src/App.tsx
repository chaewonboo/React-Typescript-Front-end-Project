import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import DashboardLayout from "./layouts/DashboardLayout";
import DashboardPage from "./pages/DashboardPage";
import SettingsPage from "./pages/SettingsPage";
import ToolsPage from "./pages/ToolsPage";
import ProjectsPage from "./pages/ProjectsPage";
import ExecutionPage from "./pages/ExecutionPage";
import CustomPage from "./pages/CustomPage";
import ResultsPage from "./pages/ResultsPage";

function DashboardWrapper({ theme, setTheme }: { theme: "auto" | "light" | "dark"; setTheme: (t: "auto" | "light" | "dark") => void }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };

  return <DashboardLayout theme={theme} setTheme={setTheme} onLogout={handleLogout} />;
}

function App() {
  const [theme, setTheme] = useState<"auto" | "light" | "dark">("auto");
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/dashboard/*"
          element={<DashboardWrapper theme={theme} setTheme={setTheme} />}
        >
          <Route index element={<Navigate to="settings" replace />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="tools" element={<ToolsPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="execution" element={<ExecutionPage />} />
          <Route path="custom" element={<CustomPage />} />
          <Route path="results" element={<ResultsPage />} />
          <Route path="home" element={<DashboardPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
