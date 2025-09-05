// src/data/executionData.ts

export interface Tool {
    name: string;
    status: "active" | "inactive";
    version: string;
    lastUpdated: string;
    estimatedTime: string;
}

export interface Category {
    id: string;
    name: string;
    color: string;
    icon: string;
    tools: Tool[];
}

export const executionCategories: Category[] = [
    {
        id: "ai-review",
        name: "AI 소스 리뷰",
        color: "#9C27B0",
        icon: "🤖",
        tools: [
            { name: "ChatGPT", status: "active", version: "4.0", lastUpdated: "2025-01-15", estimatedTime: "2분" },
            { name: "Claude", status: "active", version: "3.5", lastUpdated: "2025-01-10", estimatedTime: "3분" },
            { name: "Cursor", status: "active", version: "0.42", lastUpdated: "2025-01-12", estimatedTime: "1분" },
            { name: "GitHub Copilot", status: "active", version: "1.156", lastUpdated: "2025-01-08", estimatedTime: "2분" },
        ],
    },
    {
        id: "static-analysis",
        name: "정적 분석",
        color: "#2196F3",
        icon: "🔍",
        tools: [
            { name: "SonarQube", status: "active", version: "10.3", lastUpdated: "2025-01-14", estimatedTime: "5분" },
            { name: "Coverity", status: "active", version: "2023.6", lastUpdated: "2025-01-11", estimatedTime: "8분" },
            { name: "PVS-Studio", status: "active", version: "7.25", lastUpdated: "2025-01-09", estimatedTime: "6분" },
        ],
    },
    {
        id: "api-performance",
        name: "API 성능 테스트",
        color: "#4CAF50",
        icon: "⚡",
        tools: [
            { name: "Apidog", status: "active", version: "2.4.12", lastUpdated: "2025-01-13", estimatedTime: "3분" },
            { name: "JMeter", status: "active", version: "5.6.2", lastUpdated: "2025-01-07", estimatedTime: "4분" },
            { name: "LoadRunner", status: "inactive", version: "2023.3", lastUpdated: "2024-12-20", estimatedTime: "7분" },
        ],
    },
    {
        id: "security-scan",
        name: "보안 취약점 스캔",
        color: "#F44336",
        icon: "🛡️",
        tools: [
            { name: "OWASP ZAP", status: "active", version: "2.14.0", lastUpdated: "2025-01-12", estimatedTime: "6분" },
            { name: "ACUNETIX", status: "active", version: "24.1", lastUpdated: "2025-01-06", estimatedTime: "10분" },
            { name: "Arachni", status: "inactive", version: "1.6.1", lastUpdated: "2024-11-15", estimatedTime: "8분" },
        ],
    },
    {
        id: "code-quality",
        name: "코드 품질 검사",
        color: "#FF9800",
        icon: "📊",
        tools: [
            { name: "복잡도 분석", status: "active", version: "1.0", lastUpdated: "2025-01-10", estimatedTime: "2분" },
            { name: "중복 코드 검사", status: "active", version: "1.2", lastUpdated: "2025-01-08", estimatedTime: "3분" },
            { name: "코딩 표준 검사", status: "active", version: "2.1", lastUpdated: "2025-01-14", estimatedTime: "4분" },
        ],
    },
];
  