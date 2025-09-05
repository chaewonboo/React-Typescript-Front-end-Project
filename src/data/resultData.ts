export interface ResultHistory {
    id: string;
    user: string;
    project: string;
    tools: string[];
    date: string;
    time: string;
    status: string;
    score: number | null;
    issues: number | null;
    duration: string | null;
}

export const resultHistory: ResultHistory[] = [
    {
        id: "exec001",
        user: "김홍희",
        project: "스마트팩토리",
        tools: ["ChatGPT", "SonarQube"],
        date: "2025-01-15",
        time: "14:30",
        status: "완료",
        score: 85,
        issues: 3,
        duration: "7분",
    },
    {
        id: "exec002",
        user: "권동규",
        project: "IoT시스템",
        tools: ["Cursor", "OWASP ZAP"],
        date: "2025-01-15",
        time: "13:45",
        status: "완료",
        score: 92,
        issues: 1,
        duration: "7분",
    },
    {
        id: "exec003",
        user: "김민호",
        project: "AI챗봇",
        tools: ["Claude", "JMeter"],
        date: "2025-01-14",
        time: "16:20",
        status: "완료",
        score: 78,
        issues: 5,
        duration: "7분",
    },
    {
        id: "exec004",
        user: "구인영",
        project: "블록체인플랫폼",
        tools: ["GitHub Copilot", "Coverity"],
        date: "2025-01-14",
        time: "11:15",
        status: "실행중",
        score: null,
        issues: null,
        duration: null,
    },
    {
        id: "exec005",
        user: "채원부",
        project: "데이터분석",
        tools: ["ChatGPT", "복잡도 분석"],
        date: "2025-01-13",
        time: "09:30",
        status: "완료",
        score: 88,
        issues: 2,
        duration: "5분",
    },
];
  