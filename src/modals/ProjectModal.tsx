import { IoIosCloseCircleOutline } from "react-icons/io";

interface ProjectModalProps {
    open: boolean;
    onClose: () => void;
}

export default function ProjectModal({ open, onClose }: ProjectModalProps) {
    if (!open) return null;

    return (
        <div className="modal">
            <div className="modal-overlay" onClick={onClose}></div>
            <div className="modal-content">
                <div className="modal-header">
                    <h3 id="project-modal-title">프로젝트 정보</h3>
                    <button className="modal-close" onClick={onClose}>
                        <IoIosCloseCircleOutline />
                    </button>
                </div>
                <div className="modal-body">
                    <div className="form-group">
                        <label className="form-label">프로젝트명</label>
                        <input type="text" className="form-control" id="project-name" />
                    </div>
                    <div className="form-group">
                        <label className="form-label">설명</label>
                        <textarea className="form-control" id="project-description"></textarea>
                    </div>
                    <div className="form-group">
                        <label className="form-label">개발환경</label>
                        <textarea className="form-control" id="project-environment"></textarea>
                    </div>
                    <div className="form-group">
                        <label className="form-label">도구</label>
                        <textarea className="form-control" id="project-tools"></textarea>
                    </div>
                    <div className="form-group">
                        <label className="form-label">주요 기능</label>
                        <textarea className="form-control" id="project-features"></textarea>
                    </div>
                    <div className="form-group">
                        <label className="form-label">상태</label>
                        <select className="form-control" id="project-status">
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
                    <button className="btn btn--primary">저장</button>
                </div>
            </div>
        </div>
    );
}
