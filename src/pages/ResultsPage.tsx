import { useState } from "react";
import { resultHistory } from "../data/resultData";
import type { ResultHistory } from "../data/resultData";
import { generateHtmlReport } from "../utils/reportGenerator";
import "../styles/global.css";

export default function ResultsPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("");

    const filteredResults = resultHistory.filter((exec: ResultHistory) => {
        const matchesSearch =
            searchTerm === "" ||
            exec.user.includes(searchTerm) ||
            exec.project.includes(searchTerm) ||
            exec.tools.some((tool) => tool.includes(searchTerm)) ||
            exec.id.toString().includes(searchTerm);

        const matchesStatus =
            statusFilter === "" || exec.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const handleHtmlDownload = () => {
        const htmlContent = generateHtmlReport(resultHistory);
        const blob = new Blob([htmlContent], { type: "text/html" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "execution_report.html";
        link.click();
    };

    const handleDetail = (exec: ResultHistory) => {
        alert(
            `실행 결과 상세 정보:\n\n` +
            `실행 ID: ${exec.id}\n` +
            `사용자: ${exec.user}\n` +
            `프로젝트: ${exec.project}\n` +
            `실행 도구: ${exec.tools.join(", ")}\n` +
            `실행 시간: ${exec.date} ${exec.time}\n` +
            `상태: ${exec.status}\n` +
            `품질 점수: ${exec.score ?? "-"}\n` +
            `발견된 이슈: ${exec.issues ?? "-"}\n` +
            `소요 시간: ${exec.duration ?? "-"}`
        );
    };

    return (
        <div className="page results-page">
            <div className="page-content">
                <div className="reports-header">
                    <div style={{ display: "flex", gap: "8px" }}>
                        <input
                            type="text"
                            placeholder="실행 결과 검색..."
                            className="form-control"
                            style={{ maxWidth: "250px" }}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />

                        <select
                            className="form-control"
                            style={{ maxWidth: "150px" }}
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option value="">전체 상태</option>
                            <option value="완료">완료</option>
                            <option value="실행중">실행중</option>
                            <option value="오류">오류</option>
                        </select>
                    </div>

                    <div className="download-buttons">
                        <button className="btn btn--secondary" onClick={() => alert("PDF 다운로드 기능이 실행되었습니다.")}>PDF 다운로드</button>
                        <button className="btn btn--secondary" onClick={() => alert("Word 다운로드 기능이 실행되었습니다.")}>Word 다운로드</button>
                        <button className="btn btn--secondary" onClick={handleHtmlDownload}>HTML 다운로드</button>
                    </div>
                </div>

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
                        {filteredResults.length > 0 ? (
                            filteredResults.map((exec: ResultHistory) => (
                                <tr key={exec.id} className="tool-name">
                                    <td>{exec.id}</td>
                                    <td>{exec.user}</td>
                                    <td>{exec.project}</td>
                                    <td>{exec.tools.join(", ")}</td>
                                    <td>
                                        {exec.date} {exec.time}
                                    </td>
                                    <td>
                                        <span
                                            className={`status-badge ${exec.status === "완료"
                                                    ? "완료"
                                                    : exec.status === "실행중"
                                                        ? "실행중"
                                                        : "오류"
                                                }`}
                                        >
                                            {exec.status}
                                        </span>
                                    </td>
                                    <td>{exec.score ?? "-"}</td>
                                    <td>{exec.issues ?? "-"}</td>
                                    <td>
                                        <button className="btn btn--outline btn--sm" onClick={() => handleDetail(exec)}>
                                            상세보기
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={9} style={{ textAlign: "center", padding: "20px" }}>
                                    검색 조건에 맞는 실행 결과가 없습니다.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
