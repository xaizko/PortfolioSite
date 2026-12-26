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
                About me developer...
            </p>

            <hr className="app-divider" />

            <div className="about-section">
                <h4 className="pixel-subheading about-mint">Between matches</h4>
                <p className="app-copy">
                    About me hobbies...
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