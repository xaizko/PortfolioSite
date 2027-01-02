import { useRef } from "react";
import type { AppId } from "./apps";
import { PROJECTS, technologies } from "./content/projects";
import "./css/Apps.css";

interface ResumeAppProps {
    onOpenApp: (app: AppId) => void;
    onSelectProject: (projectId: string, rowEl: HTMLElement) => void;
}

// Add ids to add projects to resume
const FEATURED_IDS = ["quant-bro"] as const;

export function ResumeApp({ onOpenApp, onSelectProject }: ResumeAppProps) {
    const scrollRef = useRef<HTMLDivElement>(null);

    const featuredProjects = FEATURED_IDS.flatMap((id) => {
        const project = PROJECTS.find((p) => p.id === id);
        return project ? [project] : [];
    });

    function scrollToSection(id: string) {
        const el = scrollRef.current?.querySelector(`#resume-${id}`);
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function scrollToTop() {
        scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    }

    return (
        <div className="resume-app">
            <div className="resume-sticky-header">
                <h3 className="pixel-heading">Tony Tran</h3>
                <p className="resume-subtitle">
                    BS/MS in Computer Engineering · Rochester Institute of Technology
                </p>

                <div className="resume-nav-row">
                    <button type="button" className="resume-pill" onClick={() => scrollToSection("experience")}>
                        Experience
                    </button>
                    <button type="button" className="resume-pill" onClick={() => scrollToSection("education")}>
                        Education
                    </button>
                    <button type="button" className="resume-pill" onClick={() => scrollToSection("projects")}>
                        Projects
                    </button>
                    <button type="button" className="resume-pill" onClick={() => scrollToSection("skills")}>
                        Skills
                    </button>
                    <span className="resume-scroll-hint">SCROLL ⌄</span>
                </div>
            </div>

            <div className="resume-scroll-body" ref={scrollRef}>
                <section id="resume-experience" className="resume-section">
                    <h4 className="pixel-subheading">Experience &amp; leadership</h4>

                    <article className="resume-item">
                        <div className="resume-item-head">
                            <strong>RIT Esports</strong>
                            <span className="resume-dates">May 2026 - Present</span>
                        </div>
                        <span className="resume-role">Technical Manager</span>
                        <p className="app-copy">
                            Lead a technical team of 10+ members. I set up Git workflows, review code and run
                            weekly planning meetings. We built a TypeScript Discord bot with Prisma and
                            PostgreSQL to automate club tasks. I also maintain the club&apos;s servers and
                            competition PCs.
                        </p>
                    </article>

                    <article className="resume-item">
                        <div className="resume-item-head">
                            <strong>Society of Software Engineers</strong>
                            <span className="resume-dates">Nov 2025 - Present</span>
                        </div>
                        <span className="resume-role">Full Stack Developer</span>
                        <p className="app-copy">
                            Built a scheduling interface in TypeScript, React and Next.js. Mentors can set their
                            availability so members can find a tutoring slot. I share progress, review
                            teammates&apos; code and plan the next features at weekly meetings.
                        </p>
                    </article>

                    <article className="resume-item">
                        <div className="resume-item-head">
                            <strong>Launch Initiative</strong>
                            <span className="resume-dates">Sep 2025 - Present</span>
                        </div>
                        <span className="resume-role">Avionics Member</span>
                        <p className="app-copy">
                            Designed a long-range image transmission system with LoRa and a Raspberry Pi for the
                            team&apos;s IREC entry. I also programmed telemetry sensors and flight software for a
                            Level 1 flight, including data logging and deployment.
                        </p>
                    </article>

                    <article className="resume-item">
                        <div className="resume-item-head">
                            <strong>Brooklyn Tech</strong>
                            <span className="resume-dates">Sep 2024 - Jun 2025</span>
                        </div>
                        <span className="resume-role">Lead Lab Technician</span>
                        <p className="app-copy">
                            Diagnosed faults with multimeters and oscilloscopes, then repaired the circuits with
                            precision soldering. I tracked hundreds of components for classroom labs and taught
                            students safe soldering techniques and digital electronics.
                        </p>
                    </article>
                </section>

                <hr className="app-divider" />

                <section id="resume-education" className="resume-section">
                    <h4 className="pixel-subheading">Education</h4>

                    <article className="resume-item">
                        <span className="resume-school">Rochester Institute of Technology</span>
                        <strong className="resume-degree">
                            BS/MS in Computer Engineering · August 2025 – Present
                        </strong>
                        <p className="app-copy">
                            Coursework includes digital systems design, circuits, assembly, computer science,
                            cybersecurity, databases and digital electronics.
                        </p>
                    </article>
                </section>

                <hr className="app-divider" />

                <section id="resume-projects" className="resume-section">
                    <h4 className="pixel-subheading">Projects</h4>

                    <div className="resume-project-list">
                        {featuredProjects.map((project) => (
                            <button
                                key={project.id}
                                type="button"
                                className="resume-project-card"
                                onClick={(e) => onSelectProject(project.id, e.currentTarget)}
                            >
                                <span className="resume-project-icon">
                                    <img src={project.icon} alt="" />
                                </span>

                                <span className="resume-project-info">
                                    <span className="resume-project-top">
                                        <strong>{project.name}</strong>
                                        <span className="resume-project-badges">
                                            {project.tech.slice(0, 2).map((techId) => {
                                                const tech = technologies[techId];
                                                return (
                                                    <span key={techId} className="resume-tech-badge">
                                                        <img src={tech.logo} alt="" />
                                                        <span>{tech.label}</span>
                                                    </span>
                                                );
                                            })}
                                        </span>
                                    </span>
                                    <span className="resume-project-summary">{project.summary}</span>
                                </span>

                                <span className="contact-chevron">›</span>
                            </button>
                        ))}
                    </div>
                </section>

                <hr className="app-divider" />

                <section id="resume-skills" className="resume-section">
                    <h4 className="pixel-subheading">Technical skills</h4>

                    <div className="resume-skill-group">
                        <span className="resume-role">Languages</span>
                        <p className="app-copy">
                            C, C++, Rust, x86 assembly, ARM Cortex-M0+ assembly, Python, Java, Lua, TypeScript and
                            SQL
                        </p>
                    </div>

                    <div className="resume-skill-group">
                        <span className="resume-role">Developer tools</span>
                        <p className="app-copy">
                            Neovim, VS Code, IntelliJ IDEA, Git, Vercel and CMake
                        </p>
                    </div>

                    <div className="resume-skill-group">
                        <span className="resume-role">Platforms, frameworks and databases</span>
                        <p className="app-copy">
                            Linux, GitHub, React, Anchor, Zephyr, JUnit, Wireshark, Prisma and PostgreSQL
                        </p>
                    </div>
                </section>

                <div className="resume-footer-actions">
                    <button type="button" className="resume-top-btn" onClick={scrollToTop}>
                        Back to top
                    </button>
                    <button
                        type="button"
                        className="cta-btn cta-pink"
                        onClick={() => onOpenApp("contact")}
                    >
                        Get in touch
                    </button>
                </div>
            </div>
        </div>
    );
}