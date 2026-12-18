import "./css/LockScreen.css";
import { useEffect, useState } from "react";
import { lockDateFormatter, timeFormatter } from "../utility/timeConverter";

interface LockScreenProps {
    onUnlock: () => void;
}

export function LockScreen({ onUnlock }: LockScreenProps) {
    const [now, setNow] = useState(() => new Date());

    // Update the current time every second
    useEffect(() => {
        const id = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(id);
    }, []);

    // Handle keydown events to unlock the screen
    useEffect(() => {
        function handleKeyDown(e: KeyboardEvent) {
            // Ignore composition key events
            if (e.isComposing || e.ctrlKey || e.metaKey || e.altKey || e.key === "Tab") {
                return;
            }

            // Allow space key
            if (e.key === " " && e.target instanceof HTMLButtonElement) {
                return;
            }

            // Unlock on any other key press
            if (e.key.length === 1) {
                onUnlock();
            }
        }

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [onUnlock]);

    return (
        <div className="lock-screen" onClick={onUnlock}>
            <div className="lock-header">
                <h1 className="lock-title">
                    <img src="/images/icons/lock.png" alt="" />
                    <span>Xaizko's Portfolio</span>
                </h1>

                <time className="lock-clock" dateTime={now.toISOString()}>
                    <span className="lock-time">{timeFormatter.format(now)}</span>
                    <span className="lock-date">{lockDateFormatter.format(now)}</span>
                </time>
            </div>

            <button
                type="button"
                className="unlock-btn"
                onClick={(e) => {
                    e.stopPropagation();
                    onUnlock();
                }}
            >
                <img src="/images/icons/keyboard.png" alt="" />
                <span>Press any key or click to unlock</span>
            </button>
        </div>
    );
}