import "./css/StartMenu.css";
import { APPS, type AppId } from "./apps";

interface StartMenuProps {
    onOpenApp: (app: AppId, launcher: HTMLElement) => void;
    onOpenGitHub: () => void;
    onLock: () => void;
}

export function StartMenu ({ onOpenApp, onOpenGitHub, onLock }: StartMenuProps) {
    return (
        <nav className="start-menu">
            {/* Profile header */}
            <button
                type="button"
                className="start-profile"
                onClick={(e) => onOpenApp("about", e.currentTarget)}
            >
                <img className="start-avatar" src="/images/icons/avatar.png" alt="" />
                <div className="start-user">
                    <span className="start-name">Tony Tran</span>
                    <span className="start-handle">@xaizko</span>
                </div>
            </button>

            <hr className="start-divider" />

            {/* App grid */}
            <div className="start-grid">
                {APPS.map((app) => (
                    <button
                        key={app.id}
                        type="button"
                        className="start-app-btn"
                        onClick={(e) => onOpenApp(app.id, e.currentTarget)}
                    >
                        <img src={app.icon} alt="" />
                        <span>{app.label}</span>
                    </button>
                ))}

                <button type="button" className="start-app-btn" onClick={onOpenGitHub}>
                    <img src="/images/icons/github.png" alt="" />
                    <span>GitHub</span>
                </button>
            </div>

            <hr className="start-divider" />

            {/* Lock screen button */}
            <button type="button" className="start-lock-btn" onClick={onLock}>
                <img src="/images/icons/lock.png" alt="" />
                <span>Lock screen</span>
            </button>
        </nav>
    );
}