import { useEffect, useState } from "react";
import { dateFormatter, timeFormatter } from "../utility/timeConverter"

export function Taskbar() {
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
                <img src="/public/images/icons/heart.png" alt="" />
                <img src="/public/images/icons/heart.png" alt="" />
                <img src="/public/images/icons/heart.png" alt="" />
                <span>Xaizko</span>
            </div>

            {/* Center of taskbar */}
            <div className="taskbar-center">
                <button type="button" className="taskbar-avatar">
                    <img src="/public/images/icons/avatar.png" alt="" />
                </button>
                
                {/* Divider between avatar and buttons */}   
                <span className="taskbar-divider"></span>

                <button type="button" className="taskbar-btn">
                    <img src="/public/images/icons/projects.png" alt="" />
                </button>
                <button type="button" className="taskbar-btn">
                    <img src="/public/images/icons/resume.png" alt="" />
                </button>
                <button type="button" className="taskbar-btn">
                    <img src="/public/images/icons/contact.png" alt="" />
                </button>
                <button type="button" className="taskbar-btn">
                    <img src="/public/images/icons/github.png" alt="" />
                </button>
            </div>

            {/* Right side task bar */}
            <div className="taskbar-right">
                <div className="taskbar-tray">
                    <button type="button" className="taskbar-btn">
                        <img src="/public/images/icons/wifi.png" alt="" />
                    </button>
                    <button type="button" className="taskbar-btn">
                        <img src="/public/images/icons/sound.png" alt="" />
                    </button>
                    <button type="button" className="taskbar-btn">
                        <img src="/public/images/icons/battery.png" alt="" />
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