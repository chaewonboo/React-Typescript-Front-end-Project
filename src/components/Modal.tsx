import { ReactNode } from "react";
import "../styles/global.css";

interface ModalProps {
    title: string;
    children: ReactNode;
    onClose: () => void;
    onSave?: () => void;
}

export default function Modal({ title, children, onClose, onSave }: ModalProps) {
    return (
        <div className="modal-overlay">
            <div className="modal-content">
                {/* Header */}
                <div className="modal-header">
                    <h3>{title}</h3>
                    <button className="modal-close" onClick={onClose}>
                        &times;
                    </button>
                </div>

                {/* Body */}
                <div className="modal-body">{children}</div>

                {/* Footer */}
                <div className="modal-footer">
                    <button className="btn btn--outline" onClick={onClose}>
                        취소
                    </button>
                    {onSave && (
                        <button className="btn btn--primary" onClick={onSave}>
                            저장
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
