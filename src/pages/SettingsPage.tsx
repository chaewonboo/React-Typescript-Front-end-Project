import { useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import EmployeeModal from "../modals/EmployeeModal";
import EmployeeEditModal from "../modals/EmployeeEditModal";
import { users as initialUsers } from "../data/usersData";
import type { User } from "../data/usersData";
import "../styles/global.css";

interface ThemeContext {
    theme: "auto" | "light" | "dark";
    setTheme: (theme: "auto" | "light" | "dark") => void;
}

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState<"company" | "theme" | "account" | "security" | "employees">("company");
    const { theme, setTheme } = useOutletContext<ThemeContext>();
    const [users, setUsers] = useState<User[]>(initialUsers);
    const [showEmployeeModal, setShowEmployeeModal] = useState(false);
    const [editUser, setEditUser] = useState<User | null>(null);
    const handleSaveUser = (updatedUser: User) => {
        setUsers(users.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
        setEditUser(null);
    };

    const [employees, setEmployees] = useState(initialUsers)
    const handleDelete = (id: string) => {
        const confirmed = window.confirm("정말로 이 직원을 삭제하시겠습니까?");
        if (confirmed) {
            setEmployees((prev) => prev.filter((emp) => emp.id !== id));
        }
    };

    // 임시 사용자 설정
    const [currentUser, setCurrentUser] = useState({
        name: "김홍희",
        role: "개발자",
    });

    useEffect(() => {
        const current = document.documentElement.getAttribute("data-color-scheme");
        if (current === "dark") {
            setTheme("dark");
        } else if (current === "light") {
            setTheme("light");
        } else {
            setTheme("auto");
        }
    }, []);

    const handleThemeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value as "auto" | "light" | "dark";
        setTheme(value);

        if (value === "auto") {
            document.documentElement.removeAttribute("data-color-scheme");
        } else {
            document.documentElement.setAttribute("data-color-scheme", value);
        }
    };

    return (
        <div className="page settings-page">
            <div className="page-content">
                {/* 탭 버튼 */}
                <div className="settings-tabs">
                    <button className={`tab-btn ${activeTab === "company" ? "active" : ""}`} onClick={() => setActiveTab("company")}>
                        회사정보
                    </button>
                    <button className={`tab-btn ${activeTab === "theme" ? "active" : ""}`} onClick={() => setActiveTab("theme")}>
                        테마설정
                    </button>
                    <button className={`tab-btn ${activeTab === "account" ? "active" : ""}`} onClick={() => setActiveTab("account")}>
                        계정관리
                    </button>
                    <button className={`tab-btn ${activeTab === "security" ? "active" : ""}`} onClick={() => setActiveTab("security")}>
                        보안
                    </button>
                    <button className={`tab-btn ${activeTab === "employees" ? "active" : ""}`} onClick={() => setActiveTab("employees")}>
                        직원관리
                    </button>
                </div>


                {activeTab === "company" && (
                    <div className="tab-content active">
                        <div className="card">
                            <div className="card__header">
                                <h3>회사 정보</h3>
                            </div>
                            <div className="card__body">
                                <div className="form-group">
                                    <label className="form-label">회사명</label>
                                    <input type="text" className="form-control" defaultValue="디에스멘토링" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">부서</label>
                                    <input type="text" className="form-control" defaultValue="연구소" />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">시스템 설명</label>
                                    <textarea className="form-control">AI기반 소스 품질관리 자동화 센터</textarea>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                { activeTab === "theme" && (
                    <div className="tab-content active">
                        <div className="card">
                            <div className="card__header">
                                <h3>테마 설정</h3>
                            </div>
                            <div className="card__body">
                                <div className="form-group">
                                    <label className="form-label">테마 선택</label>
                                    <select
                                        className="form-control"
                                        value={theme}
                                        onChange={handleThemeChange}
                                    >
                                        <option value="auto">시스템 설정 따라가기</option>
                                        <option value="light">라이트 테마</option>
                                        <option value="dark">다크 테마</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === "account" && (
                    <div className="tab-content active">
                        <div className="card">
                            <div className="card__header">
                                <h3>계정 관리</h3>
                            </div>
                            <div className="card__body">
                                <div className="form-group">
                                    <label className="form-label">사용자 이름</label>
                                    <input type="text" className="form-control" id="user-name-input" value={currentUser.name}
                                        onChange={(e) =>
                                            setCurrentUser({ ...currentUser, name: e.target.value })
                                        } />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">역할</label>
                                    <input type="text" className="form-control" id="user-role-input" value={currentUser.role} readOnly />
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === "security" && (
                    <div className="tab-content active">
                        <div className="card">
                            <div className="card__header">
                                <h3>보안 설정</h3>
                            </div>
                            <div className="card__body tool-name" >
                                <div className="form-group">
                                    <label>
                                        <input type="checkbox" defaultChecked /> 2차 인증 활성화
                                    </label>
                                </div>
                                <div className="form-group">
                                    <label>
                                        <input type="checkbox" defaultChecked /> 로그인 기록 저장
                                    </label>
                                </div>
                                <div className="form-group">
                                    <label>
                                        <input type="checkbox" /> 자동 로그아웃 (30분)
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === "employees" && (
                    <div className="tab-content active">
                        <div className="card">
                            <div className="card__header">
                                <h3>직원 관리</h3>
                                <button className="btn btn--primary" onClick={() => setShowEmployeeModal(true)}>신규 등록</button>
                            </div>
                            <div className="card__body tool-name">
                                <div className="employees-table">
                                    <table className="data-table">
                                        <thead>
                                            <tr>
                                                <th>이름</th>
                                                <th>ID</th>
                                                <th>부서</th>
                                                <th>담당 프로젝트</th>
                                                <th>역할</th>
                                                <th>작업</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {users.map((user) => (
                                                <tr key={user.id}>
                                                    <td>{user.name}</td>
                                                    <td>{user.code}</td>
                                                    <td>{user.department}</td>
                                                    <td>{user.projects.join(", ")}</td>
                                                    <td>{user.role}</td>
                                                    <td>
                                                        <button className="btn btn--sm btn--outline" onClick={() => setEditUser(user)}>수정</button>
                                                        <button className="btn btn--sm btn--outline" onClick={() => handleDelete(user.id)}>삭제</button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                {showEmployeeModal && <EmployeeModal onClose={() => setShowEmployeeModal(false)} />}
                {editUser && (
                    <EmployeeEditModal
                        open={!!editUser}
                        onClose={() => setEditUser(null)}
                        user={editUser}
                        onSave={handleSaveUser}
                    />
                )}
            </div>
        </div>
    );
}
