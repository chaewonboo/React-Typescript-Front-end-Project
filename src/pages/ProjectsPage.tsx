import "../styles/global.css";
import { projects as initialProjects } from "../data/projectsData";
import type { Project } from "../data/projectsData";
import { useState } from "react";
import ProjectEditModal from "../modals/ProjectEditModal";
import ProjectAddModal from "../modals/ProjectAddModal";

export default function ProjectsPage() {
    const [projects, setProjects] = useState<Project[]>(initialProjects);
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [showModal, setShowModal] = useState(false);

    const handleEditClick = (project: Project) => {
        setSelectedProject(project);
        setShowModal(true);
    };

    const handleSave = (updated: Project) => {
        setProjects((prev) =>
            prev.map((p) => (p.id === updated.id ? updated : p))
        );
    };

    const handleDelete = (id: string) => {
        if (window.confirm("정말로 이 프로젝트를 삭제하시겠습니까?")) {
            setProjects(projects.filter((p) => p.id !== id));
        }
    };

    const [showAddModal, setShowAddModal] = useState(false);
    const handleAddProject = (newProject: Project) => {
        setProjects([...projects, newProject]);
    };

    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("전체 상태");

    const filteredProjects = projects.filter((project) => {
        const matchesSearch =
            project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            project.description.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus =
            statusFilter === "전체 상태" || project.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    return (
        <div className="page projects-page">
            <div className="page-content">
                <div className="projects-header">
                    <div className="projects-search">
                        <input
                            type="text"
                            placeholder="프로젝트 검색..."
                            className="form-control"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <select
                            className="form-control"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                        >
                            <option>전체 상태</option>
                            <option>진행중</option>
                            <option>완료</option>
                        </select>
                    </div>
                    <button className="btn btn--primary" onClick={() => setShowAddModal(true)}>새 프로젝트</button>
                </div>

                {/* 프로젝트 카드 */}
                <div className="projects-grid">
                    {filteredProjects.map((project) => (
                        <div key={project.id} className="project-card">
                            <div className="project-header">
                                <h3 className="project-title">{project.name}</h3>
                                <span className={`project-status ${project.status}`}>{project.status}</span>
                            </div>

                            <p className="project-description">{project.description}</p>

                            <div className="project-details">
                                <div className="project-detail-item">
                                    <span className="project-detail-label">환경</span>
                                    <span className="project-detail-value">{project.environment}</span>
                                </div>
                                <div className="project-detail-item">
                                    <span className="project-detail-label">도구</span>
                                    <span className="project-detail-value">{project.tools}</span>
                                </div>
                                <div className="project-detail-item">
                                    <span className="project-detail-label">기능</span>
                                    <span className="project-detail-value">{project.features}</span>
                                </div>
                                <div className="project-detail-item">
                                    <span className="project-detail-label">팀원</span>
                                    <div className="project-members">
                                        {project.members.map((member, idx) => (
                                            <span key={idx} className="member-tag">{member}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="project-detail-item">
                                    <span className="project-detail-label">기간</span>
                                    <span className="project-detail-value">
                                        {project.startDate} ~ {project.endDate}
                                    </span>
                                </div>
                            </div>

                            <div className="project-actions">
                                <button className="btn btn--primary" onClick={() => handleEditClick(project)}>수정</button>
                                <button className="btn btn--outline" onClick={() => handleDelete(project.id)}>삭제</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <ProjectEditModal
                open={showModal}
                onClose={() => setShowModal(false)}
                project={selectedProject}
                onSave={handleSave}
            />
            {showAddModal && (
                <ProjectAddModal
                    open={showAddModal}
                    onClose={() => setShowAddModal(false)}
                    onSave={handleAddProject}
                />
            )}
        </div>
    );
}
