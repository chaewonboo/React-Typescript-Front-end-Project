// src/data/workflowData.ts
export interface WorkflowTool {
    id: string;
    name: string;
    category: string;
}

export interface SavedWorkflow {
    name: string;
    tools: string[];
}

export const workflowTools: WorkflowTool[] = [
    { id: "chatgpt", name: "ChatGPT (AI 소스 리뷰)", category: "AI 소스 리뷰" },
    { id: "claude", name: "Claude (AI 소스 리뷰)", category: "AI 소스 리뷰" },
    { id: "cursor", name: "Cursor (AI 소스 리뷰)", category: "AI 소스 리뷰" },
    { id: "copilot", name: "GitHub Copilot (AI 소스 리뷰)", category: "AI 소스 리뷰" },
    { id: "sonarqube", name: "SonarQube (정적 분석)", category: "정적 분석" },
    { id: "coverity", name: "Coverity (정적 분석)", category: "정적 분석" },
    { id: "pvs", name: "PVS-Studio (정적 분석)", category: "정적 분석" },
    { id: "apidog", name: "Apidog (API 성능 테스트)", category: "API 성능 테스트" },
    { id: "jmeter", name: "JMeter (API 성능 테스트)", category: "API 성능 테스트" },
    { id: "loadrunner", name: "LoadRunner (API 성능 테스트)", category: "API 성능 테스트" },
    { id: "zap", name: "OWASP ZAP (보안 취약점 스캔)", category: "보안 취약점 스캔" },
    { id: "acunetix", name: "ACUNETIX (보안 취약점 스캔)", category: "보안 취약점 스캔" },
    { id: "arachni", name: "Arachni (보안 취약점 스캔)", category: "보안 취약점 스캔" },
    { id: "complexity", name: "복잡도 분석 (코드 품질 검사)", category: "코드 품질 검사" },
    { id: "duplication", name: "중복 코드 검사 (코드 품질 검사)", category: "코드 품질 검사" },
    { id: "standard", name: "코딩 표준 검사 (코드 품질 검사)", category: "코드 품질 검사" },
];

export const defaultWorkflows: SavedWorkflow[] = [
    { name: "빠른 검증", tools: ["ChatGPT", "SonarQube", "복잡도 분석"] },
    { name: "보안 중심", tools: ["OWASP ZAP", "Coverity", "코딩 표준 검사"] },
    { name: "성능 중심", tools: ["JMeter", "Apidog", "API 통합 테스트"] },
];
