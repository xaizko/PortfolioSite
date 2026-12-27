import type { AppId } from "./apps"
import "./css/Apps.css"

interface AboutAppProps {
    onOpenApp: (app: AppId) => void;
}

export function AboutApp({ onOpenApp }: AboutAppProps) {
    return (
        <div className="app-content about-app">
            <div className="about-header">
                <img className="about-avatar" src="/images/icons/avatar.png" alt="Avatar" />
                <div className="about-identity">
                    <h3 className="pixel-heading">Tony Tran</h3>
                    <span className="about-handle">@xaizko</span>
                </div>
            </div>

            <p className="app-copy">
                I&apos;m a computer engineering student at RIT who loves low-level and embedded coding. I enjoy
                building utility scripts, digging into how systems work under the hood, and picking up new tech
                along the way.
            </p>

            <hr className="app-divider" />

            <div className="about-section">
                <h4 className="pixel-subheading about-mint">Between matches</h4>
                <p className="app-copy">
                    Off the clock, you&apos;ll usually find me tinkering with fun hardware projects or messing
                    around with my homelab. I also really enjoy video games!
                </p>
            </div>

            <div className="about-actions">
                <button
                    type="button"
                    className="cta-btn cta-purple"
                    onClick={() => onOpenApp("projects")}
                >
                    View projects →
                </button>
                <button
                    type="button"
                    className="cta-btn cta-pink"
                    onClick={() => onOpenApp("contact")}
                >
                    Get in touch →
                </button>
            </div>
        </div>
    );
}