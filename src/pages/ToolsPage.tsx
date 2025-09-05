// src/pages/ToolsPage.tsx
import { useState } from "react";
import "../styles/global.css";
import { categories as initialCategories } from "../data/toolsData";
import ToolSettingsModal from "../modals/ToolSettingsModal";
import ToolRegisterModal from "../modals/ToolRegisterModal";

export default function ToolsPage() {
    const [categories, setCategories] = useState(initialCategories);
    const [selectedTool, setSelectedTool] = useState<any | null>(null);

    const handleSaveTool = (updatedTool: any) => {
        setCategories((prev) =>
            prev.map((cat) => ({
                ...cat,
                tools: cat.tools.map((tool) =>
                    tool.name === updatedTool.name ? updatedTool : tool
                ),
            }))
        );
    };

    const [showRegisterModal, setShowRegisterModal] = useState(false);
    const handleRegisterTool = (tool: any) => {
        setCategories((prev) =>
            prev.map((cat, idx) =>
                idx === 0
                    ? { ...cat, tools: [...cat.tools, tool] }
                    : cat
            )
        );
      };

    return (
        <div className="page tools-page">
            <div className="page-content">
                <div className="tools-categories">
                    {categories.map((cat) => (
                        <div key={cat.id} className={`category-section category-${cat.id}`}>
                            {/* 카테고리 헤더 */}
                            <div className="category-section-header">
                                <h3>
                                    {cat.icon} {cat.name}
                                </h3>
                                <button className="btn btn--primary" onClick={() => setShowRegisterModal(true)}>등록</button>
                            </div>

                            {/* 도구 카드 리스트 */}
                            <div className="tools-list">
                                {cat.tools.map((tool, tIdx) => (
                                    <div key={tIdx} className="tool-card">
                                        <div className="tool-card-header">
                                            <h4 className="tool-card-name">{tool.name}</h4>
                                            <span
                                                className={`status-badge ${tool.status === "active" ? "active" : "inactive"}`}
                                            >
                                                {tool.status === "active" ? "활성" : "비활성"}
                                            </span>
                                        </div>
                                        <div className="tool-card-body">
                                            <p>버전: {tool.version}</p>
                                            <p>마지막 업데이트: {tool.lastUpdated}</p>
                                            <p>예상 시간: {tool.estimatedTime}</p>
                                        </div>
                                        <div className="tool-card-footer">
                                            <button className="btn btn--primary" onClick={() => setSelectedTool(tool)}
                                            >설정</button>
                                            <button className="btn btn--outline" onClick={() => {
                                                if (window.confirm(`정말로 이 도구를 삭제하시겠습니까?`)) {
                                                    setCategories((prev) =>
                                                        prev.map((cat) => ({
                                                            ...cat,
                                                            tools: cat.tools.filter((t) => t.name !== tool.name),
                                                        }))
                                                    );
                                                }
                                            }}>삭제</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {selectedTool && (
                <ToolSettingsModal
                    open={!!selectedTool}
                    onClose={() => setSelectedTool(null)}
                    tool={selectedTool}
                    onSave={handleSaveTool} // ✅ 저장 시 실행
                />
            )}
            <ToolRegisterModal
                open={showRegisterModal}
                onClose={() => setShowRegisterModal(false)}
                onSave={handleRegisterTool}
            />
        </div>
    );
}
