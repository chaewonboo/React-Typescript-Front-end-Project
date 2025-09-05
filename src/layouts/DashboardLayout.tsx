import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";
import "../styles/global.css";

interface DashboardLayoutProps {
    theme: "auto" | "light" | "dark";
    setTheme: (theme: "auto" | "light" | "dark") => void;
    onLogout: () => void;
}

export default function DashboardLayout({ theme, setTheme, onLogout }: DashboardLayoutProps) {
    const location = useLocation();

    const getTitle = () => {
        switch (location.pathname) {
            case "/dashboard/settings":
                return "환경설정";
            case "/dashboard/tools":
                return "도구관리";
            case "/dashboard/projects":
                return "프로젝트관리";
            case "/dashboard/execution":
                return "개별실행";
            case "/dashboard/custom":
                return "원하는대로 실행";
            case "/dashboard/results":
                return "실행결과";
            case "/dashboard/home":
                return "대시보드";
            default:
                return "디에스멘토링";
        }
    };

    return (
        <div className="app-container">
            <Sidebar />
            <main className="main-content">
                {/* theme과 setTheme을 TopBar에도 전달 */}
                <TopBar title={getTitle()} theme={theme} setTheme={setTheme} onLogout={onLogout} />
                <div className="page-content">
                    {/* Outlet에 context도 전달 → SettingsPage에서 받아 쓸 수 있음 */}
                    <Outlet context={{ theme, setTheme }} />
                </div>
            </main>
        </div>
    );
}
