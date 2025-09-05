import { useState } from "react";
import "../styles/global.css";

interface Report {
    id: number;
    user: string;
    project: string;
    tool: string;
    time: string;
    status: "완료" | "실행중" | "오류";
    score: number;
    issues: number;
}

export default function ReportsPage() {
    const [reports] = useState<Report[]>([
        {
            id: 1001,
            user: "김홍희",
            project: "Chakan LDAP",
            tool: "SonarQube",
            time: "2025-08-25 14:30",
            status: "완료",
            score: 95,
            issues: 2,
        },
        {
            id: 1002,
            user: "권동규",
            project: "AI Analyzer",
            tool: "ESLint",
            time: "2025-08-25 13:10",
            status: "실행중",
            score: 0,
            issues: 0,
        },
        {
            id: 1003,
            user: "채원부",
            project: "Sync Engine",
            tool: "Checkstyle",
            time: "2025-08-24 18:45",
            status: "오류",
            score: 60,
            issues: 5,
        },
    ]);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState<"" | "완료" | "실행중" | "오류">("");

    const filteredReports = reports.filter((r) => {
        const matchSearch =
            r.user.includes(search) ||
            r.project.includes(search) ||
            r.tool.includes(search);
        const matchStatus = statusFilter ? r.status === statusFilter : true;
        return matchSearch && matchStatus;
    });

    return (
        <div className="page reports-page">
            <div className="page-content">
                {/* Header */}
                <div className="reports-header">
                    <div className="reports-filters">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="실행 결과 검색..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <select
                            className="form-control"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value as any)}
                        >
                            <option value="">전체 상태</option>
                            <option value="완료">완료</option>
                            <option value="실행중">실행중</option>
                            <option value="오류">오류</option>
                        </select>
                    </div>
                    <div className="download-buttons">
                        <button className="btn btn--outline">PDF 다운로드</button>
                        <button className="btn btn--outline">Word 다운로드</button>
                        <button className="btn btn--outline">HTML 다운로드</button>
                    </div>
                </div>

                {/* Table */}
                <div className="reports-table">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>실행 ID</th>
                                <th>사용자</th>
                                <th>프로젝트</th>
                                <th>도구</th>
                                <th>실행 시간</th>
                                <th>상태</th>
                                <th>품질 점수</th>
                                <th>이슈 수</th>
                                <th>작업</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredReports.length > 0 ? (
                                filteredReports.map((r) => (
                                    <tr key={r.id}>
                                        <td>{r.id}</td>
                                        <td>{r.user}</td>
                                        <td>{r.project}</td>
                                        <td>{r.tool}</td>
                                        <td>{r.time}</td>
                                        <td>
                                            <span className={`badge ${r.status}`}>{r.status}</span>
                                        </td>
                                        <td>{r.score}</td>
                                        <td>{r.issues}</td>
                                        <td>
                                            <button className="btn btn--sm btn--outline">상세</button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={9}>검색 결과가 없습니다.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
