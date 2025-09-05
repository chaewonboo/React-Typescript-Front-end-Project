import { useState } from "react";
import "../styles/global.css";

interface Tool {
    id: number;
    name: string;
}

export default function IndividualPage() {
    const [projects] = useState<string[]>([
        "Chakan LDAP",
        "AI Analyzer",
        "Sync Engine",
    ]);
    const [selectedProject, setSelectedProject] = useState("");
    const [sourcePath, setSourcePath] = useState("/src/main/java");
    const [tools] = useState<Tool[]>([
        { id: 1, name: "SonarQube" },
        { id: 2, name: "ESLint" },
        { id: 3, name: "Checkstyle" },
    ]);
    const [logs, setLogs] = useState<string[]>(["시스템 준비 완료"]);
    const [progress, setProgress] = useState(0);
    const [status, setStatus] = useState("대기 중...");

    const handleRun = (tool: Tool) => {
        setStatus(`${tool.name} 실행 중...`);
        setProgress(0);
        setLogs((prev) => [...prev, `${tool.name} 실행 시작`]);

        // 간단한 progress 시뮬레이션
        let percent = 0;
        const interval = setInterval(() => {
            percent += 20;
            setProgress(percent);
            if (percent >= 100) {
                clearInterval(interval);
                setStatus(`${tool.name} 완료`);
                setLogs((prev) => [...prev, `${tool.name} 실행 완료`]);
            }
        }, 500);
    };

    return (
        <div className="page individual-page">
            <div className="page-content">
                <div className="execution-setup">
                    <div className="setup-row">
                        <div className="form-group">
                            <label className="form-label">프로젝트 선택</label>
                            <select
                                className="form-control"
                                value={selectedProject}
                                onChange={(e) => setSelectedProject(e.target.value)}
                            >
                                <option value="">프로젝트를 선택하세요</option>
                                {projects.map((p, idx) => (
                                    <option key={idx} value={p}>
                                        {p}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label">소스 경로</label>
                            <input
                                type="text"
                                className="form-control"
                                value={sourcePath}
                                onChange={(e) => setSourcePath(e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                <div className="execution-content">
                    <div className="tools-section">
                        <h3>실행 가능한 도구</h3>
                        <div className="tools-grid">
                            {tools.map((tool) => (
                                <div key={tool.id} className="card tool-card">
                                    <div className="card__body">
                                        <p>{tool.name}</p>
                                    </div>
                                    <div className="card__footer">
                                        <button
                                            className="btn btn--primary btn--sm"
                                            onClick={() => handleRun(tool)}
                                        >
                                            실행
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* 실행 상태 */}
                    <div className="execution-status">
                        <div className="card">
                            <div className="card__header">
                                <h3>실행 상태</h3>
                            </div>
                            <div className="card__body">
                                <div className="progress-section">
                                    <div className="progress-bar">
                                        <div
                                            className="progress-fill"
                                            style={{ width: `${progress}%` }}
                                        ></div>
                                    </div>
                                    <div className="progress-text">{status}</div>
                                </div>
                                <div className="execution-log">
                                    {logs.map((log, idx) => (
                                        <div key={idx} className="log-entry">
                                            {log}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
