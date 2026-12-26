import { useEffect, useRef, useState, type ReactNode } from "react"
import { APPS, getApp, type AppId, type PanelId, type WindowState } from "./apps"
import { AppWindow } from "./AppWindow"
import { Taskbar } from "./Taskbar"
import { StartMenu } from "./StartMenu";
import { ProjectList } from "./ProjectList"
import { PROJECTS } from "./content/projects";
import { ProjectDialog } from "./ProjectDialog";
import { AboutApp } from "./AboutApp";
import { ContactApp } from "./ContactApp";
import { EmailPanel } from "./EmailPanel";
import { GitHubPanel } from "./GitHubPanel";
import { ResumeApp } from "./ResumeApp";

interface DesktopProps {
    onLock: () => void;
}

export function Desktop({ onLock }: DesktopProps) {
    const desktopRef = useRef<HTMLDivElement>(null);
    const lastLauncherRef = useRef<HTMLElement | null>(null);

    const [windowState, setWindowState] = useState<WindowState>({ status: "closed" });
    const [activePanel, setActivePanel] = useState<PanelId>(null);
    const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

    const lastProjectRowRef = useRef<HTMLElement | null>(null);
    const selectedProject = PROJECTS.find((p) => p.id === selectedProjectId) ?? null;

    // Handle opening an app window
    useEffect(() => {
        desktopRef.current?.focus();
    }, []);

    useEffect(() => {
        if (activePanel !== "start") return;

        // if escape pressed, close window
        function handleKeyDown(e: KeyboardEvent) {
            if (e.key === "Escape") {
                setActivePanel(null);
            }
        }

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [activePanel]);

    function openApp(app: AppId, launcher?: HTMLElement | null) {
        if (launcher) lastLauncherRef.current = launcher;
        setActivePanel(null);
        setWindowState({ status: "open", app });
    }

    function handleTaskbarAppClick(app: AppId, launcher: HTMLElement) {
        if (windowState.status === "open" && windowState.app === app) {
            setWindowState({ status: "minimized", app });
            return;
        }

        openApp(app, launcher);
    }

    function minimizeWindow() {
        if (windowState.status === "open") {
            setWindowState({ status: "minimized", app: windowState.app });
        }
    }

    function closeWindow() {
        setWindowState({ status: "closed" });
        lastLauncherRef.current?.focus();
    }
    function handleSelectProject(projectId: string) {
        setActivePanel(null);
        setSelectedProjectId(projectId);
    }

    function handleCloseProject() {
        setSelectedProjectId(null);
        lastProjectRowRef.current?.focus();
    }

    const activeApp = windowState.status === "closed" ? null : getApp(windowState.app);

    const appViews: Partial<Record<AppId, () => ReactNode>> = {
        about: () => <AboutApp onOpenApp={openApp} />,
        projects: () => (
            <ProjectList
                selectedProjectId={selectedProjectId}
                onSelectProject={handleSelectProject}
            />
        ),
        contact: () => (
            <ContactApp
                onOpenEmail={() => setActivePanel("email")}
                onOpenGithub={() => setActivePanel("github")}
            />
        ),
        resume: () => (
            <ResumeApp
                onOpenApp={openApp}
                onSelectProject={handleSelectProject}
            />
        ),
    };

    return (
        <div className="desktop-shell" ref={desktopRef} tabIndex={-1}>
            <main className="desktop-workspace">
                <div className="desktop-shortcuts">
                    {APPS.map((app) => (
                        <button
                            key={app.id}
                            type="button"
                            className="shortcut-btn"
                            onClick={(e) => openApp(app.id, e.currentTarget)}
                        >
                            <img src={app.icon} alt="" />
                            <span>{app.label}</span>
                        </button>
                    ))}
                </div>

                {activeApp && (
                    <AppWindow
                        key={activeApp.id}
                        appId={activeApp.id}
                        title={activeApp.label}
                        icon={activeApp.icon}
                        isMinimized={windowState.status === "minimized"}
                        onMinimize={minimizeWindow}
                        onClose={closeWindow}
                    >
                        {appViews[activeApp.id]?.() ?? <p>{activeApp.label} coming soon...</p>}
                    </AppWindow>
                )}

                {activePanel === "start" && (
                    <StartMenu
                        onOpenApp={openApp}
                        onOpenGitHub={() => setActivePanel("github")}
                        onLock={onLock}
                    />
                )}

                {activePanel === "email" && (
                    <EmailPanel onClose={() => setActivePanel(null)} />
                )}

                {activePanel === "github" && (
                    <GitHubPanel
                        onBrowseProjects={() => openApp("projects")}
                        onClose={() => setActivePanel(null)}
                    />
                )}
            </main>

            <Taskbar
                windowState={windowState}
                isStartOpen={activePanel === "start"}
                isGitHubOpen={activePanel === "github"}
                onToggleStart={() => setActivePanel((prev) => (prev === "start" ? null : "start"))}
                onToggleGitHub={() => setActivePanel((prev) => (prev === "github" ? null : "github"))}
                onAppClick={handleTaskbarAppClick}
            />

            <ProjectDialog
                project={selectedProject}
                onClose={handleCloseProject}
            />
        </div>
    )
}