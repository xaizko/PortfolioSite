import type { ReactNode } from "react";
import type { AppId } from "./apps";
import "./css/AppWindow.css";

interface AppWindowProps {
    appId: AppId
    title: string;
    icon: string;
    isMinimized: boolean;
    onMinimize: () => void;
    onClose: () => void;
    children: ReactNode;
}

export function AppWindow({
    appId,
    title,
    icon,
    isMinimized,
    onMinimize,
    onClose,
    children,
}: AppWindowProps) {
    return (
        <section 
            className="app-window" 
            data-app={appId}
            hidden={isMinimized}
        >
            {/* This is the header section of the window */}
            <header className="window-titlebar">
                <div className="window-title">
                    <img src={icon} alt="" />
                    <h2>{title}</h2>
                </div>

                {/* Close and minimize buttons */}
                <div className="window-controls">
                    <button
                        type="button"
                        className="window-ctrl-btn"
                        onClick={onMinimize}
                    >
                        -
                    </button>
                    <button
                        type="button"
                        className="window-ctrl-btn window-ctrl-close"
                        onClick={onClose}
                    >
                        ×
                    </button>
                </div>
            </header>

            {/* This is the actual content area */}
            <div className="window-body">{children}</div>
        </section> 
    );
}