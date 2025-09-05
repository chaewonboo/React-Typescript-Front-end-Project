import { useState } from "react";
import "../styles/global.css";
import { executionCategories } from "../data/executionData";
import { defaultWorkflows } from "../data/workflowData";
import type { SavedWorkflow } from "../data/workflowData";

interface Tool {
    id: string;
    name: string;
    category: string;
}

interface Workflow {
    id: number;
    name: string;
    tools: Tool[];
}

export default function CustomPage() {
    const [workflowName, setWorkflowName] = useState("");

    const allTools: Tool[] = executionCategories.flatMap((cat) =>
        cat.tools.map((tool) => ({
            id: `${cat.id}-${tool.name}`,
            name: tool.name,
            category: cat.name,
        }))
    );

    const [selectedTools, setSelectedTools] = useState<Tool[]>([]);

    const handleSelectTool = (tool: Tool) => {
        if (selectedTools.find((t) => t.id === tool.id)) {
            setSelectedTools(selectedTools.filter((t) => t.id !== tool.id));
        } else {
            setSelectedTools([...selectedTools, tool]);
        }
    };

    const handleRemoveTool = (id: string) => {
        setSelectedTools(selectedTools.filter((t) => t.id !== id));
    };

    const handleSaveWorkflow = () => {
        if (!workflowName.trim()) {
            alert("워크플로우 이름을 입력하세요.");
            return;
        }
        if (selectedTools.length === 0) {
            alert("최소 1개 이상의 도구를 선택하세요.");
            return;
        }

        const newWorkflow: Workflow = {
            id: workflows.length + 1,
            name: workflowName,
            tools: selectedTools,
        };
        setWorkflows([...workflows, newWorkflow]);
        setWorkflowName("");
        setSelectedTools([]);
    };

    
    const [workflows, setWorkflows] = useState<Workflow[]>(() =>
        defaultWorkflows.map((wf, idx) => ({
            id: idx + 1,
            name: wf.name,
            tools: wf.tools.map(name => ({
                id: name.toLowerCase(),
                name,
                category: "" // 필요시 매핑
            }))
        }))
    );

    return (
        <div className="page custom-page">
            <div className="page-content">
                <div className="workflow-builder">
                    <div className="builder-step">
                        <h4>1단계: 워크플로우 이름</h4>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="워크플로우 이름을 입력하세요"
                            value={workflowName}
                            onChange={(e) => setWorkflowName(e.target.value)}
                        />
                    </div>

                    <div className="builder-step">
                        <h4>2단계: 실행할 도구 선택</h4>
                        <div className="tool-selection">
                            {allTools.map((tool) => (
                                <label key={tool.id} className="tool-checkbox-item">
                                    <input
                                        type="checkbox"
                                        checked={!!selectedTools.find((t) => t.id === tool.id)}
                                        onChange={() => handleSelectTool(tool)}
                                    />
                                    <span className="tool-name">{tool.name} <small>({tool.category})</small></span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="builder-step">
                        <h4>3단계: 실행 순서 설정</h4>
                        <div className="execution-order">
                            {selectedTools.length === 0 ? (
                                <p className="text-secondary">
                                    위에서 도구를 선택하면 실행 순서가 표시됩니다.
                                </p>
                            ) : (
                                selectedTools.map((tool, idx) => (
                                    <div key={tool.id} className="execution-order-item">
                                        <div className="order-number">{idx + 1}</div>
                                        <div>{tool.name} <small>({tool.category})</small></div>
                                        <button
                                            className="btn btn--sm btn--outline"
                                            onClick={() => handleRemoveTool(tool.id)}
                                        >
                                            제거
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    <button className="btn btn--primary" onClick={handleSaveWorkflow}>
                        워크플로우 저장
                    </button>
                </div>

                <div className="saved-workflows">
                    <h4>저장된 워크플로우</h4>
                    <div className="workflow-list">
                        {workflows.length === 0 && (
                            <p className="text-secondary">저장된 워크플로우가 없습니다.</p>
                        )}
                        {workflows.map((wf, idx) => (
                            <div key={idx} className="workflow-card">
                                <div className="workflow-card-header">
                                    <h3 className="workflow-card-name">{wf.name}</h3>
                                </div>
                                <div className="workflow-tools-list">
                                    {wf.tools.map((tool) => tool.name).join(", ")}
                                </div>
                                <div className="workflow-card-actions">
                                    <button className="btn btn--primary btn--sm">실행</button>
                                    <button
                                        className="btn btn--outline btn--sm"
                                        onClick={() => setWorkflows(workflows.filter((_, i) => i !== idx))}
                                    >
                                        삭제
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
