import { Taskbar } from "./Taskbar"

interface DesktopProps {
    onLock: () => void;
}

export function Desktop({ onLock }: DesktopProps) {
    return (
        <div className="desktop-shell">
            <div className="desktop-shortcuts">
                <button type="button" className="shortcut-btn">
                    <img src="/images/icons/about.png" alt="" />
                    <span>About</span>
                </button>
                <button type="button" className="shortcut-btn">
                    <img src="/images/icons/projects.png" alt="" />
                    <span>Projects</span>
                </button>
                <button type="button" className="shortcut-btn">
                    <img src="/images/icons/resume.png" alt="" />
                    <span>Resume</span>
                </button>
                <button type="button" className="shortcut-btn">
                    <img src="/images/icons/contact.png" alt="" />
                    <span>Contact</span>
                </button>
            </div>

            <Taskbar />
        </div>
    )
}