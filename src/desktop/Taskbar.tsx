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
            <div className="taskbar-left">
                {/* Left side task bar */}
                <img src="/public/images/icons/heart.png" alt="" />
                <img src="/public/images/icons/heart.png" alt="" />
                <img src="/public/images/icons/heart.png" alt="" />
                <span>Xaizko</span>

                {/* Center of taskbar */}
                <div className="taskbar-center">
                    <button type="button" className="taskbar-btn">
                        Start
                    </button>
                    <button type="button" className="taskbar-btn">
                        Projects
                    </button>
                    <button type="button" className="taskbar-btn">
                        Resume
                    </button>
                    <button type="button" className="taskbar-btn">
                        Contact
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
            </div>
        </footer>
    )
}