// src/utils/reportGenerator.ts
import type { ResultHistory } from "../data/resultData";

export function generateHtmlReport(resultHistory: ResultHistory[]): string {
    const today = new Date().toISOString().split("T")[0];

    return `
<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8" />
    <title>실행 결과 리포트</title>
    <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        h1 { text-align: center; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #ccc; padding: 8px; text-align: center; }
        th { background-color: #f2f2f2; }
    </style>
</head>
<body>
    <h1>실행 결과 리포트</h1>
    <p style="text-align:right">생성 날짜: ${today}</p>
    <table>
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
            </tr>
        </thead>
        <tbody>
            ${resultHistory.map(exec => `
                <tr>
                    <td>${exec.id}</td>
                    <td>${exec.user}</td>
                    <td>${exec.project}</td>
                    <td>${exec.tools.join(", ")}</td>
                    <td>${exec.date} ${exec.time}</td>
                    <td>${exec.status}</td>
                    <td>${exec.score ?? "-"}</td>
                    <td>${exec.issues ?? "-"}</td>
                </tr>
            `).join("")}
        </tbody>
    </table>
</body>
</html>
    `;
}
