import { useEffect, useRef } from "react";
import { technologies, type Project } from "./content/projects";
import { Gallery } from "./Gallery";
import "./css/ProjectDialog.css";

interface ProjectDialogProps {
    project: Project | null;
    onClose: () => void;
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (project && !dialog.open) {
            dialog.showModal();
        } else if (!project && dialog.open) {
            dialog.close();
        }
    }, [project]);

    if (!project) return null;

    return (
        <dialog
            ref={dialogRef}
            className="project-dialog"
            aria-labelledby="project-dialog-title"
            onClose={onClose}
        >
            <header className="dialog-titlebar">
                <button type="button" className="dialog-back-btn" onClick={onClose}>
                    ← Back
                </button>

                <button
                    type="button"
                    className="dialog-close-btn"
                    onClick={onClose}
                    aria-label="Close project details"
                >
                    ×
                </button>
            </header>

            <div className="dialog-body">
                <div className="dialog-hero">
                    <img className="dialog-icon" src={project.icon} alt="" />
                    <h2 id="project-dialog-title">{project.name}</h2>
                    <a
                        className="dialog-source-link"
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                    >
                        View source ↗
                    </a>
                </div>

                <ul className="dialog-tech-grid">
                    {project.tech.map((techId) => {
                        const tech = technologies[techId];
                        return (
                            <li key={techId} className="dialog-tech-card">
                                <img src={tech.logo} alt="" />
                                <span>{tech.label}</span>
                            </li>
                        );
                    })}
                </ul>

                <p className="dialog-description">{project.description}</p>

                <Gallery key={project.id} images={project.images} />
            </div>
        </dialog>
    );
}