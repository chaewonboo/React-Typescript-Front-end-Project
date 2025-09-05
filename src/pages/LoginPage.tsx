import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/global.css";

const demoAccounts = [
    { id: "111", password: "111", name: "김홍희", role: "개발자" },
    { id: "113", password: "113", name: "권동규", role: "팀장" },
    { id: "121", password: "121", name: "김민호", role: "개발자" },
    { id: "122", password: "122", name: "한덕호", role: "개발자" },
    { id: "124", password: "124", name: "채원부", role: "개발자" }
];

const LoginPage: React.FC = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleDemoClick = (id: string, pwd: string) => {
        setUsername(id);
        setPassword(pwd);
    };

    const handleLogin = () => {
        if (username && password) {
            localStorage.setItem("user", username);
            navigate("/dashboard/settings");
        } else {
            alert("아이디와 비밀번호를 입력하세요.");
        }
    };

    return (
        <div className="login-screen">
            <div className="particles-container">
                <div className="particles"></div>
            </div>
            <div className="matrix-bg">
                <div className="matrix-rain"></div>
            </div>

            <div className="login-container">
                {/* 왼쪽 영역 */}
                <div className="login-left">
                    <div className="logo-animation">
                        <div className="logo-circle">
                            <span className="logo-icon">🤖</span>
                        </div>
                        <h1 className="system-title">디에스멘토링</h1>
                        <h2 className="system-subtitle">AI기반 소스 품질관리 자동화 센터</h2>
                        <div className="tech-features">
                            <div className="feature-item"><span className="feature-icon">⚡</span><span>실시간 AI 분석</span></div>
                            <div className="feature-item"><span className="feature-icon">🔐</span><span>통합 보안 검사</span></div>
                            <div className="feature-item"><span className="feature-icon">📊</span><span>고급 대시보드</span></div>
                        </div>
                    </div>

                    <div className="login-form">
                        <h3>시스템 로그인</h3>
                        <div className="form-group">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="사용자 ID"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <input
                                type="password"
                                className="form-control"
                                placeholder="비밀번호"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        <button className="btn btn--primary btn--full-width" onClick={handleLogin}>
                            로그인
                        </button>
                    </div>
                </div>

                {/* 오른쪽 영역 */}
                <div className="login-right">
                    <div className="demo-accounts">
                        <h3>데모 계정</h3>
                        <div className="accounts-list">
                            {demoAccounts.map((acc) => (
                                <div
                                    key={acc.id}
                                    className="account-item"
                                    onClick={() => handleDemoClick(acc.id, acc.password)}
                                >
                                    <div className="account-info">
                                        <span className="account-name">{acc.name}</span>
                                        <span className="account-role">{acc.role}</span>
                                    </div>
                                    <div className="account-credentials">
                                        <span>ID: {acc.id}</span>
                                        <span>PWD: {acc.password}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
