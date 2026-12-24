import { useEffect, useState } from "react";
import { dateFormatter, timeFormatter } from "../utility/timeConverter"
import { APPS, type AppId, type WindowState } from "./apps";

interface TaskbarProps {
    windowState: WindowState;
    isStartOpen: boolean;
    isGitHubOpen: boolean;
    onToggleStart: () => void;
    onToggleGitHub: () => void;
    onAppClick: (app: AppId, launcher: HTMLElement) => void;
}

const PINNED_APPS = APPS.filter((app) => app.pinnedToTaskbar);

export function Taskbar({
    windowState,
    isStartOpen,
    isGitHubOpen,
    onToggleStart,
    onToggleGitHub,
    onAppClick,
}: TaskbarProps) {
    // State to hold the current time
    const [now, setNow] = useState(() => new Date())

    // Update the current time every second
    useEffect(() => {
        const id = setInterval(() => setNow(new Date()), 1000)
        return () => clearInterval(id)
    }, [])

    return (
        <footer className="taskbar">
            {/* Left side task bar */}
            <div className="taskbar-left">
                <img src="/images/icons/heart.png" alt="" />
                <img src="/images/icons/heart.png" alt="" />
                <img src="/images/icons/heart.png" alt="" />
                <span>Xaizko</span>
            </div>

            {/* Center of taskbar */}
            <div className="taskbar-center">
                <button 
                    type="button" 
                    className="taskbar-avatar"
                    data-active={isStartOpen || undefined}
                    onClick={onToggleStart}
                    >
                    <img src="/images/icons/avatar.png" alt="" />
                </button>
                
                {/* Divider between avatar and buttons */}   
                <span className="taskbar-divider"></span>

                {PINNED_APPS.map((app) => {
                    const appState = 
                        windowState.status !== "closed" && windowState.app === app.id
                            ? windowState.status
                            : undefined;
                    
                            return (
                                <button
                                    key={app.id}
                                    type="button"
                                    className="taskbar-btn"
                                    data-state={appState}
                                    onClick={(e) => onAppClick(app.id, e.currentTarget)}
                                >
                                    <img src={app.icon} alt="" />
                                </button>
                            );
                })}

                <button 
                    type="button" 
                    className="taskbar-btn"
                    data-state={isGitHubOpen ? "open" : undefined}
                    onClick={onToggleGitHub}
                >
                    <img src="/images/icons/github.png" alt="" />
                </button>
            </div>

            {/* Right side task bar */}
            <div className="taskbar-right">
                <div className="taskbar-tray">
                    <button type="button" className="taskbar-btn">
                        <img src="/images/icons/wifi.png" alt="" />
                    </button>
                    <button type="button" className="taskbar-btn">
                        <img src="/images/icons/sound.png" alt="" />
                    </button>
                    <button type="button" className="taskbar-btn">
                        <img src="/images/icons/battery.png" alt="" />
                    </button>
                </div>

                {/* Time and date */}
                <time className="taskbar-clock" dateTime={now.toISOString()}>
                    <span>{timeFormatter.format(now)}</span>
                    <span>{dateFormatter.format(now)}</span>
                </time>
            </div>
        </footer>
    );
}