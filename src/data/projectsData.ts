export interface Project {
    id: string;
    name: string;
    description: string;
    environment: string;
    tools: string;
    features: string;
    members: string[];
    status: string;
    startDate: string;
    endDate: string;
}

export const projects: Project[] = [
    {
        id: "smart-factory",
        name: "스마트팩토리",
        description: "IoT 기반 스마트 제조 관리 시스템",
        environment: "Java Spring Boot, React, PostgreSQL",
        tools: "IntelliJ IDEA, Git, Docker, Jenkins",
        features: "생산계획관리, 품질관리, 재고관리, 실시간모니터링",
        members: ["김홍희", "권동규", "채원부", "정용규"],
        status: "진행중",
        startDate: "2024-01-15",
        endDate: "2025-06-30"
    },
    {
        id: "ai-chatbot",
        name: "AI챗봇",
        description: "자연어 처리 기반 고객 상담 챗봇",
        environment: "Python FastAPI, Vue.js, MongoDB",
        tools: "PyCharm, Git, Docker, OpenAI API",
        features: "자연어이해, 의도분석, 답변생성, 학습관리",
        members: ["김홍희", "김민호", "이동현", "정용규"],
        status: "진행중",
        startDate: "2024-03-01",
        endDate: "2025-08-31"
    },
    {
        id: "blockchain-platform",
        name: "블록체인플랫폼",
        description: "분산원장 기반 투명한 거래 플랫폼",
        environment: "Node.js, Angular, Hyperledger Fabric",
        tools: "VS Code, Git, Docker, Hyperledger Composer",
        features: "스마트컨트랙트, 거래검증, 블록체인탐색, 지갑관리",
        members: ["구인영", "한덕호", "김성택"],
        status: "진행중",
        startDate: "2024-02-01",
        endDate: "2025-07-31"
    },
    {
        id: "iot-system",
        name: "IoT시스템",
        description: "사물인터넷 기반 환경 모니터링 시스템",
        environment: "C++, Python, InfluxDB, Grafana",
        tools: "Arduino IDE, Raspberry Pi, MQTT",
        features: "센서데이터수집, 실시간알림, 데이터시각화, 원격제어",
        members: ["권동규", "김태현", "김성택"],
        status: "완료",
        startDate: "2023-09-01",
        endDate: "2024-12-31"
    },
    {
        id: "data-analysis",
        name: "데이터분석",
        description: "빅데이터 기반 비즈니스 인사이트 분석",
        environment: "Python, R, Apache Spark, Elasticsearch",
        tools: "Jupyter Notebook, RStudio, Tableau",
        features: "데이터수집, 전처리, 통계분석, 머신러닝, 시각화",
        members: ["김민호", "채원부", "김유림"],
        status: "진행중",
        startDate: "2024-04-01",
        endDate: "2025-09-30"
    }
];
  