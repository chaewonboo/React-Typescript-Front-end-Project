import React, { useState } from "react";
import { executionCategories } from "../data/executionData";
import { projects } from "../data/projectsData";
import "../styles/global.css";

const ExecutionPage: React.FC = () => {
    const [selectedProject, setSelectedProject] = useState("");
    const [sourcePath, setSourcePath] = useState("/src/main/java");
    const [logs, setLogs] = useState<string[]>(["시스템 준비 완료"]);
    const [progress, setProgress] = useState(0);
    const [statusText, setStatusText] = useState("대기 중...");

    const handleExecute = (toolName: string) => {
        if (!selectedProject) {
            alert("프로젝트를 선택해주세요.");
            return;
        }

        setLogs((prev) => [...prev, `${toolName} 실행 시작 (프로젝트: ${selectedProject})`]);
        setProgress(0);
        setStatusText(`${toolName} 실행 중...`);

        let progressVal = 0;
        const interval = setInterval(() => {
            progressVal += 10;
            setProgress(progressVal);

            if (progressVal >= 100) {
                clearInterval(interval);
                setLogs((prev) => [...prev, `${toolName} 실행 완료`]);
                setLogs((prev) => [...prev, `모든 도구 실행 완료`]);
                setStatusText("실행 완료");
            }
        }, 300);
    };

    return (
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
                            {projects.map((project) => (
                                <option key={project.id} value={project.id}>
                                    {project.name}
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
                    <div className="tools-grid">
                        {executionCategories.map((category) => (
                            <div
                                key={category.id}
                                className={`tool-category category-${category.id}`}
                            >
                                <div className="category-header">
                                    <div className="flex items-center gap-8">
                                        <span className="category-icon">{category.icon}</span>
                                        <h3 className="category-title">{category.name}</h3>
                                    </div>
                                    <span className="category-count">{category.tools.length}</span>
                                </div>
                                <div className="category-tools">
                                    {category.tools.map((tool) => (
                                        <div key={tool.name} className="tool-item">
                                            <div className="tool-info">
                                                <p className="tool-name">{tool.name}</p>
                                                <p className="tool-status">
                                                    상태:{" "}
                                                    <span
                                                        className={`status-badge ${tool.status === "active" ? "active" : "inactive"
                                                            }`}
                                                    >
                                                        {tool.status === "active" ? "활성" : "비활성"}
                                                    </span>
                                                </p>
                                                <p className="tool-estimated-time">
                                                    예상 시간: {tool.estimatedTime}
                                                </p>
                                            </div>
                                            <div className="tool-actions">
                                                <div className="tool-checkbox">
                                                    <input type="checkbox" />
                                                </div>
                                                <button className="btn btn--sm btn--primary" onClick={() => handleExecute(tool.name)}
                                                >
                                                    실행
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="execution-status card">
                    <div className="card__header">
                        <h3>실행 상태</h3>
                    </div>
                    <div className="card__body">
                        <div className="progress-section">
                            <div className="progress-bar">
                                <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                            </div>
                            <div className="progress-text">{statusText}</div>
                        </div>
                        <div className="execution-log">
                            {logs.map((log, i) => (
                                <div key={i} className="log-entry">
                                    {log}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExecutionPage;
