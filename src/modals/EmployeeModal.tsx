import "../styles/global.css"; // 모달 CSS가 포함된 global.css 사용

interface EmployeeModalProps {
    onClose: () => void;
}

export default function EmployeeModal({ onClose }: EmployeeModalProps) {
    return (
        <div className="modal">
            <div className="modal-overlay" onClick={onClose}></div>
            <div className="modal-content">
                <div className="modal-header">
                    <h3>새 직원 등록</h3>
                    <button className="modal-close" onClick={onClose}>
                        ×
                    </button>
                </div>
                <div className="modal-body">
                    <div className="form-group">
                        <label className="form-label">이름</label>
                        <input type="text" className="form-control" />
                    </div>
                    <div className="form-group">
                        <label className="form-label">ID</label>
                        <input type="text" className="form-control" />
                    </div>
                    <div className="form-group">
                        <label className="form-label">부서</label>
                        <input type="text" className="form-control" defaultValue="연구소" />
                    </div>
                    <div className="form-group">
                        <label className="form-label">역할</label>
                        <select className="form-control" defaultValue="개발자">
                            <option value="개발자">개발자</option>
                            <option value="팀장">팀장</option>
                            <option value="매니저">매니저</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label className="form-label">담당 프로젝트</label>
                        <div className="project-checkboxes">
                            <label><input type="checkbox" /> 스마트팩토리</label>
                            <label><input type="checkbox" /> AI챗봇</label>
                            <label><input type="checkbox" /> 블록체인플랫폼</label>
                            <label><input type="checkbox" /> IoT시스템</label>
                            <label><input type="checkbox" /> 데이터분석</label>
                        </div>
                    </div>
                </div>
                <div className="modal-footer">
                    <button className="btn btn--secondary" onClick={onClose}>
                        취소
                    </button>
                    <button className="btn btn--primary">저장</button>
                </div>
            </div>
        </div>
    );
}
