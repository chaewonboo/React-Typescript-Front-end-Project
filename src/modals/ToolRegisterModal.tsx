// src/modals/ToolRegisterModal.tsx
import { IoIosCloseCircleOutline } from "react-icons/io";
import { useState } from "react";

interface ToolRegisterModalProps {
    open: boolean;
    onClose: () => void;
    onSave: (tool: {
        name: string;
        version: string;
        estimatedTime: string;
        status: "active" | "inactive";
    }) => void;
}

export default function ToolRegisterModal({ open, onClose, onSave }: ToolRegisterModalProps) {
    const [formData, setFormData] = useState({
        name: "",
        version: "1.0.0",
        estimatedTime: "5분",
        status: "active" as "active" | "inactive",
    });

    if (!open) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSave = () => {
        if (!formData.name.trim()) {
            alert("도구명을 입력하세요!");
            return;
        }
        onSave(formData);
        onClose();
    };

    return (
        <div className="modal">
            <div className="modal-overlay" onClick={onClose}></div>
            <div className="modal-content">
                <div className="modal-header">
                    <h3>새 도구 등록</h3>
                    <button className="modal-close" onClick={onClose}>
                        <IoIosCloseCircleOutline />
                    </button>
                </div>
                <div className="modal-body">
                    <div className="form-group">
                        <label className="form-label">도구명</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="도구 이름을 입력하세요"
                            className="form-control"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">버전</label>
                        <input
                            type="text"
                            name="version"
                            className="form-control"
                            value={formData.version}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">예상 시간</label>
                        <input
                            type="text"
                            name="estimatedTime"
                            className="form-control"
                            value={formData.estimatedTime}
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
                            <option value="active">활성</option>
                            <option value="inactive">비활성</option>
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
