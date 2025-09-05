// src/data/appData.ts
export const appData = {
    users: [
        { id: "111", password: "111", name: "김홍희", code: "111", department: "연구소", projects: ["스마트팩토리", "AI챗봇"], totalRuns: 45, todayRuns: 8, role: "개발자" },
        { id: "112", password: "112", name: "구인영", code: "112", department: "연구소", projects: ["블록체인플랫폼"], totalRuns: 38, todayRuns: 6, role: "개발자" },
        { id: "113", password: "113", name: "권동규", code: "113", department: "연구소", projects: ["스마트팩토리", "IoT시스템"], totalRuns: 52, todayRuns: 12, role: "팀장" },
        { id: "121", password: "121", name: "김민호", code: "121", department: "연구소", projects: ["AI챗봇", "데이터분석"], totalRuns: 41, todayRuns: 9, role: "개발자" },
        { id: "122", password: "122", name: "한덕호", code: "122", department: "연구소", projects: ["블록체인플랫폼"], totalRuns: 36, todayRuns: 5, role: "개발자" },
        { id: "123", password: "123", name: "김태현", code: "123", department: "연구소", projects: ["IoT시스템"], totalRuns: 29, todayRuns: 4, role: "개발자" },
        { id: "124", password: "124", name: "채원부", code: "124", department: "연구소", projects: ["스마트팩토리", "데이터분석"], totalRuns: 33, todayRuns: 7, role: "개발자" },
    ],
    projects: [
        { id: "smart-factory", name: "스마트팩토리", description: "IoT 기반 스마트 제조 관리 시스템", environment: "Java Spring Boot, React, PostgreSQL", tools: "IntelliJ IDEA, Git, Docker, Jenkins", features: "생산계획관리, 품질관리, 재고관리, 실시간모니터링", members: ["김홍희", "권동규", "채원부"], status: "진행중", startDate: "2024-01-15", endDate: "2025-06-30" },
        { id: "ai-chatbot", name: "AI챗봇", description: "자연어 처리 기반 고객 상담 챗봇", environment: "Python FastAPI, Vue.js, MongoDB", tools: "PyCharm, Git, Docker, OpenAI API", features: "자연어이해, 의도분석, 답변생성, 학습관리", members: ["김홍희", "김민호", "이동현"], status: "진행중", startDate: "2024-03-01", endDate: "2025-08-31" },
        { id: "blockchain-platform", name: "블록체인플랫폼", description: "분산원장 기반 투명한 거래 플랫폼", environment: "Node.js, Angular, Hyperledger Fabric", tools: "VS Code, Git, Docker, Hyperledger Composer", features: "스마트컨트랙트, 거래검증, 블록체인탐색, 지갑관리", members: ["구인영", "한덕호"], status: "진행중", startDate: "2024-02-01", endDate: "2025-07-31" },
    ],
    categories: [
        { id: "ai-review", name: "AI 소스 리뷰", icon: "🤖", tools: [{ name: "ChatGPT", status: "active", version: "4.0" }, { name: "Claude", status: "active", version: "3.5" }] },
        { id: "static-analysis", name: "정적 분석", icon: "🔍", tools: [{ name: "SonarQube", status: "active", version: "10.3" }, { name: "Coverity", status: "active", version: "2023.6" }] },
    ],
    execution_history: [
        { id: "exec001", user: "김홍희", project: "스마트팩토리", tools: ["ChatGPT", "SonarQube"], date: "2025-01-15", time: "14:30", status: "완료", score: 85, issues: 3, duration: "7분" },
        { id: "exec002", user: "권동규", project: "IoT시스템", tools: ["Cursor", "OWASP ZAP"], date: "2025-01-15", time: "13:45", status: "완료", score: 92, issues: 1, duration: "7분" },
    ],
};
  