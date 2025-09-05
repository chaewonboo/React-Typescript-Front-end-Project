import { NavLink } from "react-router-dom";
import "../styles/global.css"; // 스타일 불러오기

export default function Sidebar() {
    return (
        <nav className="sidebar">
            <div className="sidebar-header">
                <div className="logo">
                    <span className="logo-icon">🤖</span>
                    <div className="logo-text">
                        <h2>디에스멘토링</h2>
                        <p>QA 자동화 센터</p>
                    </div>
                </div>
            </div>

            <ul className="sidebar-menu">
                <li>
                    <NavLink
                        to="/dashboard/settings"
                        className={({ isActive }) => "menu-item" + (isActive ? " active" : "")}
                    >
                        <span>⚙️</span> 환경설정
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/dashboard/tools"
                        className={({ isActive }) => "menu-item" + (isActive ? " active" : "")}
                    >
                        <span>🔧</span> 도구관리
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/dashboard/projects"
                        className={({ isActive }) => "menu-item" + (isActive ? " active" : "")}
                    >
                        <span>📁</span> 프로젝트관리
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/dashboard/execution"
                        className={({ isActive }) => "menu-item" + (isActive ? " active" : "")}
                    >
                        <span>🎯</span> 개별실행
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/dashboard/custom"
                        className={({ isActive }) => "menu-item" + (isActive ? " active" : "")}
                    >
                        <span>⚡</span> 원하는대로 실행
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/dashboard/home"
                        className={({ isActive }) => "menu-item" + (isActive ? " active" : "")}
                    >
                        <span>📊</span> 대시보드
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/dashboard/results"
                        className={({ isActive }) => "menu-item" + (isActive ? " active" : "")}
                    >
                        <span>📄</span> 실행 결과
                    </NavLink>
                </li>
            </ul>

            <div className="sidebar-footer">
                <div className="user-profile">
                    <div className="user-avatar">👤</div>
                    <div className="user-info">
                        <span className="user-name">김홍희</span>
                        <span className="user-role">개발자</span>
                    </div>
                </div>
            </div>
        </nav>
    );
}
