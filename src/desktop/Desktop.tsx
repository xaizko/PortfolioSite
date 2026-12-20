import { useEffect, useRef, useState } from "react"
import { APPS, getApp, type AppId, type PanelId, type WindowState } from "./apps"
import { AppWindow } from "./AppWindow"
import { Taskbar } from "./Taskbar"

interface DesktopProps {
    onLock: () => void;
}

export function Desktop({ onLock }: DesktopProps) {
    const desktopRef = useRef<HTMLDivElement>(null);
    const lastLauncherRef = useRef<HTMLElement | null>(null);

    const [windowState, setWindowState] = useState<WindowState>({ status: "closed" });
    const [activePanel, setActivePanel] = useState<PanelId>(null);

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

    const activeApp = windowState.status === "closed" ? null: getApp(windowState.app);
    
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
                        <p>{activeApp.label} content...</p>
                    </AppWindow>
                )}

                {activePanel === "start" && (
                    <nav className="start-menu">
                        {APPS.map((app) => (
                            <button
                                key={app.id}
                                type="button"
                                className="start-menu-item"
                                onClick={(e) => handleTaskbarAppClick(app.id, e.currentTarget)}
                            >
                                <img src={app.icon} alt="" />
                                <span>{app.label}</span>
                            </button>
                        ))}
                        <button type="button" className="start-menu-item" onClick={onLock}>
                            Lock Screen
                        </button>
                    </nav>
                )}
            </main>

            <Taskbar
                windowState={windowState}
                isStartOpen={activePanel === "start"}
                onToggleStart={() => setActivePanel((prev) => (prev === "start" ? null : "start"))}
                onAppClick={handleTaskbarAppClick}
            />
        </div>
    )
}