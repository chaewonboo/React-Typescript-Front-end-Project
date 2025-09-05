import { useEffect } from "react";
import "../styles/global.css";

interface TopBarProps {
    title: string; 
    theme: "auto" | "light" | "dark";
    setTheme: (theme: "auto" | "light" | "dark") => void;
    onLogout: () => void; 
  }

export default function TopBar({ title, theme, setTheme, onLogout }: TopBarProps) {

    useEffect(() => {
        const current = document.documentElement.getAttribute("data-color-scheme");
        if (current === "dark") {
            setTheme("dark");
        } else {
            setTheme("light");
        }
    }, []);

    const handleThemeToggle = () => {
        const newTheme = theme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-color-scheme", newTheme);
        setTheme(newTheme);
    };

    const handleLogout = () => {
        const confirmLogout = window.confirm("로그아웃 하시겠습니까?");
        if (confirmLogout) {

            localStorage.removeItem("token");
            onLogout();
        }
    };

    return (
        <header className="top-bar">
            <div className="top-bar-left">
                <h1>{title}</h1>
            </div>
            <div className="top-bar-right">
                <button
                    className="btn btn--outline btn--sm"
                    onClick={handleThemeToggle}
                >
                    <span id="theme-icon">{theme === "dark" ? "🌙" : "☀️"}</span>
                </button>
                <button
                    className="btn btn--primary btn--sm"
                    onClick={handleLogout}
                >
                    로그아웃
                </button>
            </div>
        </header>
    );
}
