import "./css/Apps.css";

interface ContactAppProps {
    onOpenEmail: () => void;
    onOpenGithub: () => void;
}

export function ContactApp({ onOpenEmail, onOpenGithub }: ContactAppProps) {
    return (
        <div className="app-content contact-app">
            <div className="contact-header">
                <h3 className="pixel-heading">Say hello</h3>
                <p className="app-copy">
                    Want to talk about a project? Contact me with the following below.
                </p>
            </div>

            <div className="contact-list">
                <button type="button" className="contact-row" onClick={onOpenEmail}>
                    <span className="contact-icon-box contact-icon-pink">
                        <img src="/images/icons/contact.png" alt="" />
                    </span>
                    <span className="contact-row-text">
                        <strong>Email</strong>
                        <span>xaizko@67@gmail.com</span>
                    </span>
                    <span className="contact-chevron" >›</span>
                </button>

                <button type="button" className="contact-row" onClick={onOpenGithub}>
                    <span className="contact-icon-box">
                        <img src="/images/icons/github.png" alt="" />
                    </span>
                    <span className="contact-row-text">
                        <strong>Github</strong>
                        <span>github.com/xaizko</span>
                    </span>
                    <span className="contact-chevron" >›</span>
                </button>
            </div>
        </div>

    );
}