import { IoIosCloseCircleOutline } from "react-icons/io";
import type { Project } from "../data/projectsData";
import { useState } from "react";

interface ProjectAddModalProps {
    open: boolean;
    onClose: () => void;
    onSave: (newProject: Project) => void;
}

export default function ProjectAddModal({ open, onClose, onSave }: ProjectAddModalProps) {
    if (!open) return null;

    const [form, setForm] = useState({
        name: "",
        description: "",
        environment: "",
        tools: "",
        features: "",
        status: "진행중",
        startDate: new Date().toISOString().split("T")[0], // 기본 오늘 날짜
        endDate: "",
        members: [] as string[]
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleSave = () => {
        const newProject: Project = {
            id: Date.now().toString(), // 간단히 timestamp로 id 생성
            ...form,
        };
        onSave(newProject);
        onClose();
    };

    return (
        <div className="modal">
            <div className="modal-overlay" onClick={onClose}></div>
            <div className="modal-content">
                <div className="modal-header">
                    <h3>새 프로젝트</h3>
                    <button className="modal-close" onClick={onClose}>
                        <IoIosCloseCircleOutline />
                    </button>
                </div>

                <div className="modal-body">
                    <div className="form-group">
                        <label className="form-label">프로젝트명</label>
                        <input
                            type="text"
                            className="form-control"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">설명</label>
                        <textarea
                            className="form-control"
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">개발환경</label>
                        <textarea
                            className="form-control"
                            name="environment"
                            value={form.environment}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">도구</label>
                        <textarea
                            className="form-control"
                            name="tools"
                            value={form.tools}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">주요 기능</label>
                        <textarea
                            className="form-control"
                            name="features"
                            value={form.features}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">상태</label>
                        <select
                            className="form-control"
                            name="status"
                            value={form.status}
                            onChange={handleChange}
                        >
                            <option value="진행중">진행중</option>
                            <option value="완료">완료</option>
                            <option value="대기">대기</option>
                        </select>
                    </div>
                </div>

                <div className="modal-footer">
                    <button className="btn btn--outline" onClick={onClose}>
                        취소
                    </button>
                    <button className="btn btn--primary" onClick={handleSave}>
                        저장
                    </button>
                </div>
            </div>
        </div>
    );
}
