import "./css/ProjectList.css";
import { PROJECTS, technologies } from "./content/projects";

interface ProjectListProps {
    selectedProjectId: string | null;
    onSelectProject: (projectId: string) => void;
}

export function ProjectList({
    selectedProjectId,
    onSelectProject,
}: ProjectListProps) {
    return (
        <div className="project-list">
            {PROJECTS.map((project) => (
                <button
                    key={project.id}
                    type="button"
                    className="project-row"
                    aria-pressed={selectedProjectId === project.id}
                    onClick={() => onSelectProject(project.id)}
                >
                    <img className="project-row-icon" src={project.icon} alt="" />

                    <div className="project-row-info">
                        <span className="project-row-name">{project.name}</span>
                        <span className="project-row-summary">{project.summary}</span>
                    </div>

                    <div className="project-row-badges">
                        {project.tech.slice(0, 2).map((techId) => {
                            const tech = technologies[techId];
                            return (
                                <span key={techId} className="tech-badge">
                                    <img src={tech.logo} alt="" />
                                    <span>{tech.label}</span>
                                </span>
                            );
                        })}
                    </div>
                </button>
            ))}
        </div>
    );
}