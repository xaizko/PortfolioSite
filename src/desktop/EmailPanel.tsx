import "./css/Apps.css";

interface EmailPanelProps {
    onClose: () => void;
}

const EMAIL = "xaizko67@gmail.com";

const TOPICS = [
  { label: "Project idea", subject: "Project idea" },
  { label: "Say hello", subject: "Hello Tony!" },
];

export function EmailPanel({ onClose }: EmailPanelProps) {
    return (
        <div className="overlay-panel">
            <button type="button" className="panel-close-btn" onClick={onClose}>
                x
            </button>

            <h3 className="pixel-heading">Email Tony</h3>
            <p className="email-address">{EMAIL}</p>

            <p className="app-copy">
                Pick a topic to open a draft in your email app. You can edit the subject and message before
                sending.
            </p>

            <div className="email-topics">
                {TOPICS.map((topic) => (
                    <a
                        key={topic.label}
                        className="cta-btn cta-pink"
                        href={`mailto:${EMAIL}?subject=${encodeURIComponent(topic.subject)}`}
                    >
                        {topic.label}
                    </a>
                ))}
            </div>

            <div>
                <button type="button" className="panel-back-btn" onClick={onClose}>
                    Back
                </button>
            </div>
        </div>
    );
}