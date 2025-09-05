// src/data/dashboardData.ts
export const dashboardData = {
    activityData: {
        labels: ["01-11", "01-12", "01-13", "01-14", "01-15"],
        datasets: [
            {
                label: "일별 실행 횟수",
                data: [20, 20, 19, 22, 25],
                borderColor: "#2196F3",
                fill: false,
            },
        ],
    },
    projectQualityData: {
        labels: ["스마트팩토리", "AI챗봇", "블록체인인프라", "IoT시스템", "데이터분석"],
        datasets: [
            {
                label: "평균 품질 점수",
                data: [85, 82, 90, 78, 80],
                backgroundColor: ["#4CAF50", "#FF9800", "#F44336", "#2196F3", "#9C27B0"],
            },
        ],
    },
    toolUsageData: {
        labels: ["ChatGPT", "Claude", "Cursor", "SonarQube", "JMeter", "OWASP ZAP"],
        datasets: [
            {
                data: [15, 12, 10, 18, 8, 6],
                backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#4CAF50", "#9C27B0", "#FF9800"],
            },
        ],
    },
    developerRanking: [
        { name: "권동규", stats: "총 62회 실행 > 오늘 12회", score: 52 },
        { name: "김종휘", stats: "총 45회 실행 > 오늘 8회", score: 45 },
        { name: "김성택", stats: "총 44회 실행 > 오늘 10회", score: 44 },
    ],
};
  