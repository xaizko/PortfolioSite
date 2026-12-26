import "./css/Apps.css";

interface GitHubPanelProps {
    onBrowseProjects: () => void;
    onClose: () => void;
}

export function GitHubPanel({ onBrowseProjects, onClose }: GitHubPanelProps) {
    return (
        <div className="overlay-panel">
            <button type="button" className="panel-close-btn" onClick={onClose}>
                ×
            </button>

            <div className="about-header">
                <img className="about-avatar" src="/images/icons/avatar.png" alt="avatar" />
                <div className="about-identity">
                    <h3 className="pixel-heading">Tony Tran</h3>
                    <span className="about-handle">@xaizko</span>
                </div>
            </div>

            <p className="app-copy">
                I write systems code, build tools for gaming communities and work on full-stack apps.
                Explore my projects here or visit my profile for the full repository list.
            </p>

            <div>
                <button type="button" className="cta-btn cta-gold" onClick={onBrowseProjects}>
                    Browse projects
                </button>
            </div>

            <hr className="app-divider" />

            <a
                className="github-profile-link"
                href="https://github.com/xaizko"
                target="_blank"
            >
                <img src="/images/icons/github.png" alt="" />
                <span>github.com/xaizko</span>
                <span>↗</span>
            </a>
        </div>
    );
}