import { IoIosCloseCircleOutline } from "react-icons/io";
import { useState, useEffect } from "react";
import type { Project } from "../data/projectsData";

interface ProjectEditModalProps {
    open: boolean;
    onClose: () => void;
    project: Project | null;
    onSave: (updated: Project) => void;
}

export default function ProjectEditModal({ open, onClose, project, onSave }: ProjectEditModalProps) {
    const [formData, setFormData] = useState<Project | null>(null);

    useEffect(() => {
        if (project) {
            setFormData(project);
        }
    }, [project]);

    if (!open || !formData) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => prev ? { ...prev, [name]: value } : null);
    };

    const handleSave = () => {
        if (formData) {
            onSave(formData);
            onClose();
        }
    };

    return (
        <div className="modal">
            <div className="modal-overlay" onClick={onClose}></div>
            <div className="modal-content">
                <div className="modal-header">
                    <h3>프로젝트 수정</h3>
                    <button className="modal-close" onClick={onClose}>
                        <IoIosCloseCircleOutline />
                    </button>
                </div>

                <div className="modal-body">
                    <div className="form-group">
                        <label className="form-label">프로젝트명</label>
                        <input
                            type="text"
                            name="name"
                            className="form-control"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">설명</label>
                        <textarea
                            name="description"
                            className="form-control"
                            value={formData.description}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">개발환경</label>
                        <textarea
                            name="environment"
                            className="form-control"
                            value={formData.environment}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">도구</label>
                        <textarea
                            name="tools"
                            className="form-control"
                            value={formData.tools}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">주요 기능</label>
                        <textarea
                            name="features"
                            className="form-control"
                            value={formData.features}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">상태</label>
                        <select
                            name="status"
                            className="form-control"
                            value={formData.status}
                            onChange={handleChange}
                        >
                            <option value="진행중">진행중</option>
                            <option value="완료">완료</option>
                            <option value="대기">대기</option>
                        </select>
                    </div>
                </div>

                <div className="modal-footer">
                    <button className="btn btn--outline" onClick={onClose}>취소</button>
                    <button className="btn btn--primary" onClick={handleSave}>저장</button>
                </div>
            </div>
        </div>
    );
}
