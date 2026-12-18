export type AppId = "about" | "projects" | "resume" | "contact";

export type WindowState = 
    { status: "closed" } |
    { status: "open" | "minimized"; app: AppId };

export type PanelId = "start" | "settings" | "github" | "email" | null;

export interface AppDefinition {
    id: AppId;
    label: string;
    icon: string;
    pinnedToTaskbar: boolean;
}

export const APPS: readonly AppDefinition[] = [
    { id: "about", label: "About", icon: "/images/icons/about.png", pinnedToTaskbar: false },
    { id: "projects", label: "Projects", icon: "/images/icons/projects.png", pinnedToTaskbar: true },
    { id: "resume", label: "Resume", icon: "/images/icons/resume.png", pinnedToTaskbar: true },
    { id: "contact", label: "Contact", icon: "/images/icons/contact.png", pinnedToTaskbar: true },
];

export function getApp(id: AppId): AppDefinition {
    const app = APPS.find((app) => app.id === id);
    if (!app) throw new Error(`App with id "${id}" not found`);
    return app;
}