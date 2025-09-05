import { useEffect, useRef, useState } from "react";
import {
    Chart as ChartJS,
    LineController,
    LineElement,
    PointElement,
    LinearScale,
    Title,
    CategoryScale,
    BarController,
    BarElement,
    DoughnutController,
    ArcElement,
    Tooltip,
    Legend,
    Filler,
} from "chart.js";

import "../styles/global.css";
import "react-datepicker/dist/react-datepicker.css";
import DatePicker from "react-datepicker";

import { users } from "../data/usersData";
import { projects } from "../data/projectsData";
import { executionCategories } from "../data/executionData";

ChartJS.register(
    LineController,
    LineElement,
    PointElement,
    LinearScale,
    Title,
    CategoryScale,
    BarController,
    BarElement,
    DoughnutController,
    ArcElement,
    Tooltip,
    Legend,
    Filler
);

export default function DashboardPage() {
    const chartsRef = useRef<ChartJS[]>([]);
    const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([null, null]);
    const [startDate, endDate] = dateRange;

    const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
    const [selectedProjects, setSelectedProjects] = useState<string[]>([]);
    const [selectedTools, setSelectedTools] = useState<string[]>([]);

    const toggleSelection = (value: string, list: string[], setList: (val: string[]) => void) => {
        if (list.includes(value)) {
            setList(list.filter((v) => v !== value));
        } else {
            setList([...list, value]);
        }
    };

    useEffect(() => {
        chartsRef.current.forEach((chart) => chart.destroy());
        chartsRef.current = [];

        // 🎨 CSS 변수 가져오기
        const style = getComputedStyle(document.documentElement);
        const colorText = style.getPropertyValue("--color-text").trim();

        // Chart 기본 폰트/색상 글로벌 세팅
        ChartJS.defaults.color = colorText;
        ChartJS.defaults.font.family = style.getPropertyValue("--font-family-base").trim();

        // Line Chart
        const colorPrimary = style.getPropertyValue("--color-primary").trim();
        const colorPrimaryRgb = style.getPropertyValue("--color-teal-500-rgb").trim();

        const dailyCtx = document.getElementById("daily-activity-chart") as HTMLCanvasElement;
        if (dailyCtx) {
            const chart = new ChartJS(dailyCtx, {
                type: "line",
                data: {
                    labels: ["월", "화", "수", "목", "금"],
                    datasets: [
                        {
                            label: "일별 실행 횟수",
                            data: [20, 21, 19, 22, 25],
                            borderColor: colorPrimary,
                            backgroundColor: `rgba(${colorPrimaryRgb}, 0.1)`,
                            tension: 0.4,
                            fill: true,
                            pointRadius: 5,
                            pointBackgroundColor: colorPrimary,
                        },
                    ],
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            labels: {
                                color: style.getPropertyValue("--color-text-secondary").trim(),
                            },
                        },
                    },
                    scales: {
                        x: {
                            ticks: { color: style.getPropertyValue("--color-text-secondary").trim() },
                        },
                        y: {
                            ticks: { color: style.getPropertyValue("--color-text-secondary").trim() },
                            beginAtZero: true,
                        },
                    },
                },
            });
            chartsRef.current.push(chart);
        }

        // Bar Chart
        const qualityCtx = document.getElementById("quality-score-chart") as HTMLCanvasElement;
        if (qualityCtx) {
            const chart = new ChartJS(qualityCtx, {
                type: "bar",
                data: {
                    labels: ["스마트팩토리", "AI챗봇", "블록체인", "IoT시스템", "데이터분석"],
                    datasets: [
                        {
                            label: "평균 품질 점수",
                            data: [90, 85, 88, 80, 82],
                            backgroundColor: [
                                "#1FB8CD",
                                "#FFC185",
                                "#B4413C",
                                "#ECEBD5",
                                "#5D878F",
                            ],
                            borderColor: [
                                "#1FB8CD",
                                "#FFC185",
                                "#B4413C",
                                "#ECEBD5",
                                "#5D878F",
                            ],
                            borderWidth: 1,
                        },
                    ],
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                    },
                    scales: {
                        x: {
                            ticks: {
                                color: style.getPropertyValue("--color-text-secondary").trim(),
                            },
                        },
                        y: {
                            ticks: {
                                color: style.getPropertyValue("--color-text-secondary").trim(),
                            },
                            beginAtZero: true,
                            max: 100,
                        },
                    },
                },
            });
            chartsRef.current.push(chart);
        }

        // 🍩 Doughnut Chart
        const toolCtx = document.getElementById("tool-usage-chart") as HTMLCanvasElement;
        if (toolCtx) {
            const chart = new ChartJS(toolCtx, {
                type: "doughnut",
                data: {
                    labels: ["ChatGPT", "Claude", "Cursor", "SonarQube", "JMeter", "OWASP ZAP"],
                    datasets: [
                        {
                            data: [30, 25, 15, 20, 10, 12],
                            backgroundColor: [
                                "#1FB8CD", // ChatGPT
                                "#FFC185", // Claude
                                "#B4413C", // Cursor
                                "#ECEBD5", // SonarQube
                                "#5D878F", // JMeter
                                "#DB4545", // OWASP ZAP
                            ],
                            borderWidth: 2,
                            borderColor: "#fff",
                        },
                    ],
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: "right",
                            labels: {
                                color: style.getPropertyValue("--color-text-secondary").trim(),
                                boxWidth: 20,
                                padding: 16,
                            },
                        },
                    },
                },
            });
            chartsRef.current.push(chart);
        }

        return () => chartsRef.current.forEach((chart) => chart.destroy());
    }, []);

    return (
        <div className="page dashboard-page">
            <div className="page-content">
                <div className="dashboard-filters">
                    <div className="filter-row">
                        <div className="filter-group">
                            <label>기간 설정</label>
                            <DatePicker
                                selectsRange={true}
                                startDate={startDate}
                                endDate={endDate}
                                onChange={(update) => {
                                    setDateRange(update);
                                }}
                                isClearable={true}
                                placeholderText="날짜 범위 선택"
                                className="form-control"
                                dateFormat="yyyy-MM-dd"
                            />
                        </div>
                        <div className="filter-group">
                            <label>개발자</label>
                            <div className="multi-select">
                                {users.map((u) => (
                                    <label key={u.id} className="checkbox-item">
                                        <input
                                            type="checkbox"
                                            checked={selectedUsers.includes(u.name)}
                                            onChange={() => toggleSelection(u.name, selectedUsers, setSelectedUsers)}
                                        />
                                        {u.name}
                                    </label>
                                ))}
                            </div>
                        </div>
                        <div className="filter-group">
                            <label>프로젝트</label>
                            <div className="multi-select">
                                {projects.map((p) => (
                                    <label key={p.id} className="checkbox-item">
                                        <input
                                            type="checkbox"
                                            checked={selectedProjects.includes(p.name)}
                                            onChange={() => toggleSelection(p.name, selectedProjects, setSelectedProjects)}
                                        />
                                        {p.name}
                                    </label>
                                ))}
                            </div>
                        </div>
                        <div className="filter-group">
                            <label>개발도구</label>
                            <div className="multi-select">
                                {executionCategories.flatMap((cat) =>
                                    cat.tools.map((tool) => (
                                        <label key={tool.name} className="checkbox-item">
                                            <input
                                                type="checkbox"
                                                checked={selectedTools.includes(tool.name)}
                                                onChange={() => toggleSelection(tool.name, selectedTools, setSelectedTools)}
                                            />
                                            {tool.name}
                                        </label>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="chart-grid">
                    <div className="card">
                        <div className="card__header"><h3>일별 활동 추이</h3></div>
                        <div className="card__body" style={{ height: "250px" }}>
                            <canvas id="daily-activity-chart"></canvas>
                        </div>
                    </div>

                    <div className="card">
                        <div className="card__header"><h3>프로젝트별 품질 점수</h3></div>
                        <div className="card__body" style={{ height: "250px" }}>
                            <canvas id="quality-score-chart"></canvas>
                        </div>
                    </div>

                    <div className="card">
                        <div className="card__header"><h3>도구 사용 분포</h3></div>
                        <div className="card__body" style={{ height: "250px" }}>
                            <canvas id="tool-usage-chart"></canvas>
                        </div>
                    </div>

                    <div className="card">
                        <div className="card__header"><h3>개발자 랭킹</h3></div>
                        <div className="card__body" style={{ height: "250px", overflowY: "auto" }}>
                            <ol className="ranking-list">
                                {users
                                    .sort((a, b) => b.totalRuns - a.totalRuns) // 총 실행 횟수 내림차순
                                    .map((u, idx) => (
                                        <li className="ranking-item" key={u.id}>
                                            <div className="ranking-number">{idx + 1}</div>
                                            <div className="ranking-info">
                                                <div className="ranking-name tool-name">{u.name}</div>
                                                <div className="ranking-stats">
                                                    총 {u.totalRuns}회 실행 (오늘 {u.todayRuns}회)
                                                </div>
                                            </div>
                                            <div className="ranking-score">{u.totalRuns}</div>
                                        </li>
                                    ))}
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
