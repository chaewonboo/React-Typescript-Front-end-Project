// src/data/usersData.ts

export interface User {
    id: string;
    password: string;
    name: string;
    code: string;
    department: string;
    projects: string[];
    totalRuns: number;
    todayRuns: number;
    role: string;
}

export const users: User[] = [
    {
        id: "111",
        password: "111",
        name: "김홍희",
        code: "111",
        department: "연구소",
        projects: ["스마트팩토리", "AI챗봇"],
        totalRuns: 45,
        todayRuns: 8,
        role: "개발자",
    },
    {
        id: "112",
        password: "112",
        name: "구인영",
        code: "112",
        department: "연구소",
        projects: ["블록체인플랫폼"],
        totalRuns: 38,
        todayRuns: 6,
        role: "개발자",
    },
    {
        id: "113",
        password: "113",
        name: "권동규",
        code: "113",
        department: "연구소",
        projects: ["스마트팩토리", "IoT시스템"],
        totalRuns: 52,
        todayRuns: 12,
        role: "팀장",
    },
    {
        id: "121",
        password: "121",
        name: "김민호",
        code: "121",
        department: "연구소",
        projects: ["AI챗봇", "데이터분석"],
        totalRuns: 41,
        todayRuns: 9,
        role: "개발자",
    },
    {
        id: "122",
        password: "122",
        name: "한덕호",
        code: "122",
        department: "연구소",
        projects: ["블록체인플랫폼"],
        totalRuns: 36,
        todayRuns: 5,
        role: "개발자",
    },
    {
        id: "123",
        password: "123",
        name: "김태현",
        code: "123",
        department: "연구소",
        projects: ["IoT시스템"],
        totalRuns: 29,
        todayRuns: 4,
        role: "개발자",
    },
    {
        id: "124",
        password: "124",
        name: "채원부",
        code: "124",
        department: "연구소",
        projects: ["스마트팩토리", "데이터분석"],
        totalRuns: 33,
        todayRuns: 7,
        role: "개발자",
    },
    {
        id: "131",
        password: "131",
        name: "이동현",
        code: "131",
        department: "연구소",
        projects: ["AI챗봇"],
        totalRuns: 27,
        todayRuns: 3,
        role: "개발자",
    },
    {
        id: "132",
        password: "132",
        name: "김성택",
        code: "132",
        department: "연구소",
        projects: ["블록체인플랫폼", "IoT시스템"],
        totalRuns: 44,
        todayRuns: 10,
        role: "개발자",
    },
    {
        id: "133",
        password: "133",
        name: "김유림",
        code: "133",
        department: "연구소",
        projects: ["데이터분석"],
        totalRuns: 31,
        todayRuns: 6,
        role: "개발자",
    },
    {
        id: "134",
        password: "134",
        name: "정용규",
        code: "134",
        department: "연구소",
        projects: ["스마트팩토리", "AI챗봇"],
        totalRuns: 39,
        todayRuns: 8,
        role: "개발자",
    },
];
  