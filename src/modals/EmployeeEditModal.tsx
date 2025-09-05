import { IoIosCloseCircleOutline } from "react-icons/io";
import type { User } from "../data/usersData";

interface EmployeeEditModalProps {
    open: boolean;
    onClose: () => void;
    user: User | null; // 수정할 직원 정보
    onSave: (updatedUser: User) => void;
}

export default function EmployeeEditModal({ open, onClose, user, onSave }: EmployeeEditModalProps) {
    if (!open || !user) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { id, value } = e.target;
        onSave({ ...user, [id]: value });
    };

    return (
        <div className="modal">
            <div className="modal-overlay" onClick={onClose}></div>
            <div className="modal-content">
                <div className="modal-header">
                    <h3>직원 정보 수정</h3>
                    <button className="modal-close" onClick={onClose}>
                        <IoIosCloseCircleOutline />
                    </button>
                </div>

                <div className="modal-body">
                    <div className="form-group">
                        <label className="form-label">이름</label>
                        <input
                            type="text"
                            className="form-control"
                            id="name"
                            value={user.name}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">ID</label>
                        <input
                            type="text"
                            className="form-control"
                            id="code"
                            value={user.code}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">부서</label>
                        <input
                            type="text"
                            className="form-control"
                            id="department"
                            value={user.department}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">역할</label>
                        <select
                            className="form-control"
                            id="role"
                            value={user.role}
                            onChange={handleChange}
                        >
                            <option value="개발자">개발자</option>
                            <option value="팀장">팀장</option>
                            <option value="매니저">매니저</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">담당 프로젝트</label>
                        <div className="project-checkboxes">
                            {["스마트팩토리", "AI챗봇", "블록체인플랫폼", "IoT시스템", "데이터분석"].map((project) => (
                                <label key={project}>
                                    <input
                                        type="checkbox"
                                        checked={user.projects.includes(project)}
                                        onChange={(e) => {
                                            const newProjects = e.target.checked
                                                ? [...user.projects, project]
                                                : user.projects.filter((p) => p !== project);
                                            onSave({ ...user, projects: newProjects });
                                        }}
                                    />
                                    {project}
                                </label>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="modal-footer">
                    <button className="btn btn--outline" onClick={onClose}>
                        취소
                    </button>
                    <button className="btn btn--primary" onClick={() => onSave(user)}>
                        저장
                    </button>
                </div>
            </div>
        </div>
    );
}
