export const technologies = {
    asm: { label: "Assembly", logo: "/images/tech/assembly.svg" },
    c: { label: "C", logo: "/images/tech/c.svg" },
    cpp: { label: "C++", logo: "/images/tech/cpp.svg" },
    discordjs: { label: "discord.js", logo: "/images/tech/discordjs.svg" },
    express: { label: "Express", logo: "/images/tech/express.svg" },
    libcurl: { label: "libcurl", logo: "/images/tech/libcurl.svg" },
    makefile: { label: "Makefile", logo: "/images/tech/makefile.svg" },
    nodejs: { label: "Node.js", logo: "/images/tech/nodejs.svg" },
    postgresql: { label: "PostgreSQL", logo: "/images/tech/postgresql.svg" },
    powershell: { label: "PowerShell", logo: "/images/tech/powershell.svg" },
    python: { label: "Python", logo: "/images/tech/python.svg" },
    raylib: { label: "raylib", logo: "/images/tech/raylib.svg" },
    react: { label: "React", logo: "/images/tech/react.svg" },
    rust: { label: "Rust", logo: "/images/tech/rust.svg" },
    solana: { label: "Solana", logo: "/images/tech/solana.svg" },
    sqlite: { label: "SQLite", logo: "/images/tech/sqlite.svg" },
    typescript: { label: "TypeScript", logo: "/images/tech/typescript.svg" },
    windows: { label: "Windows", logo: "/images/tech/windows.svg" },
} as const;

export type TechId = keyof typeof technologies;

export interface ProjectImage {
    src: string;
    alt: string;
    caption: string;
}

export interface Project {
    id: string;
    name: string;
    summary: string;
    description: string;
    icon: string;
    tech: readonly TechId[];
    images: readonly ProjectImage[];
    repoUrl: string;
}

export const PROJECTS = [
    {
        id: "quant-bro",
        name: "Quant Bro",
        summary: "Practice crypto trading with live prices and simulated funds.",
        description:
            "Quant Bro lets players try trading strategies without risking real money. The React interface displays live prices from CoinGecko, while a Rust program on Solana Devnet links each player’s account to a wallet and tracks their simulated balance.",
        icon: "/images/projects/quant-bro/icon.png",
        tech: ["typescript", "react", "rust", "solana"],
        images: [
            {
                src: "/images/projects/quant-bro/cover.png",
                alt: "Quant Bro launch artwork",
                caption: "Quant Bro launch artwork",
            },
            {
                src: "/images/projects/quant-bro/source.png",
                alt: "Rust code linking a player account to a wallet and assigning a starting balance",
                caption: "Initializing a player account in lib.rs",
            },
        ],
        repoUrl: "https://github.com/xaizko/QuantBroSimulator",
    },
    {
        id: "deal4meals",
        name: "Deal4Meals",
        summary: "Compare restaurant deals and plan meals around nutrition goals.",
        description:
            "Deal4Meals brings restaurant promotions into one feed. Each deal card shows how much the offer saves and lets diners vote on its value. Diners can also plan a week of meals around calorie and protein targets.",
        icon: "/images/projects/deal4meals/icon.png",
        tech: ["typescript", "react", "nodejs", "express", "postgresql"],
        images: [
            {
                src: "/images/projects/deal4meals/cover.png",
                alt: "Deal4Meals wordmark and a duck holding a cookie on a green background",
                caption: "Deal4Meals logo",
            },
            {
                src: "/images/projects/deal4meals/source.png",
                alt: "React code tracking a diner’s vote and calculating savings from the original price",
                caption: "Votes and savings in deal_card.tsx",
            },
        ],
        repoUrl: "https://github.com/xaizko/Deal4Meals",
    },
    {
        id: "virtual-machine",
        name: "Virtual Machine",
        summary: "Run a custom instruction set on a register-based VM written in C.",
        description:
            "I built a small virtual machine to trace how a processor turns bytes into changes in register state. It reads instructions from memory, decodes their operands and executes them. A sample program writes a value to the AX register, runs a no-op and halts.",
        icon: "/images/projects/virtual-machine/icon.png",
        tech: ["c", "asm", "makefile"],
        images: [
            {
                src: "/images/projects/virtual-machine/cover.png",
                alt: "Diagram showing how MOV, NOP and HLT affect the virtual machine",
                caption: "Three instructions in the virtual CPU",
            },
            {
                src: "/images/projects/virtual-machine/source.png",
                alt: "C implementation of MOV assigning its first operand to the AX register",
                caption: "Writing to AX in virtualMachine.c",
            },
        ],
        repoUrl: "https://github.com/xaizko/virtualMachine",
    },
    {
        id: "vector-projector",
        name: "Vector Projector",
        summary: "See how changing two vectors changes their sum in 3D.",
        description:
            "I built Vector Projector to connect vector arithmetic with geometry. Users can edit the coordinates of two vectors and see the result alongside both inputs on a 3D grid. C++ handles the calculations, and raylib draws the scene as the inputs change.",
        icon: "/images/projects/vector-projector/icon.png",
        tech: ["cpp", "raylib", "makefile"],
        images: [
            {
                src: "/images/projects/vector-projector/cover.png",
                alt: "Red and blue vectors with their sum drawn in purple on a 3D grid",
                caption: "Vector addition on a 3D grid",
            },
            {
                src: "/images/projects/vector-projector/source.png",
                alt: "C++ function adding the x, y and z components of two vectors",
                caption: "Component-wise addition in VectorCalculator.cpp",
            },
        ],
        repoUrl: "https://github.com/xaizko/Vector-Projector",
    },
    {
        id: "roblox-game-launcher-v2",
        name: "Roblox Game Launcher V2",
        summary: "Launch a Roblox game directly from a Windows shortcut.",
        description:
            "I built a PowerShell utility that turns a Roblox place ID into a named Windows shortcut with an optional custom icon. The shortcut stores the launch command itself, so players can reopen the game without running the setup script again.",
        icon: "/images/projects/roblox-game-launcher-v2/icon.png",
        tech: ["powershell", "windows"],
        images: [
            {
                src: "/images/projects/roblox-game-launcher-v2/cover.png",
                alt: "PowerShell prompts for a shortcut name, game ID and optional icon path",
                caption: "Creating a custom game shortcut",
            },
            {
                src: "/images/projects/roblox-game-launcher-v2/source.png",
                alt: "PowerShell code applying an optional icon and saving a Windows shortcut",
                caption: "Saving the shortcut in RobloxShortcutMaker.ps1",
            },
        ],
        repoUrl: "https://github.com/xaizko/RobloxGameLauncherV2",
    },
    {
        id: "portfolio-site",
        name: "Portfolio OS",
        summary: "Explore my projects and résumé through a desktop interface.",
        description:
            "I designed this portfolio in Figma and built it with React and TypeScript. The desktop shortcuts, Start menu and taskbar share the same window controls. A single collection of typed project records powers the project list, résumé links and keyboard-accessible galleries.",
        icon: "/images/projects/portfolio-site/icon.png",
        tech: ["typescript", "react"],
        images: [
            {
                src: "/images/projects/portfolio-site/cover.png",
                alt: "Portfolio lock screen with a clock over a lakeside gaming room at dusk",
                caption: "Portfolio OS lock screen",
            },
            {
                src: "/images/projects/portfolio-site/source.png",
                alt: "React functions wrapping the gallery index at the first and last images",
                caption: "Circular image navigation in Gallery.tsx",
            },
        ],
        repoUrl: "https://github.com/xaizko/PortfolioSite",
    },
    {
        id: "password-manager",
        name: "Password Manager",
        summary: "A C desktop prototype for organizing local credentials.",
        description:
            "I built this prototype to explore how a C application can support both command-line setup and a graphical interface. The program accepts setup and help flags, then starts a GTK application. A separate terminal menu outlines actions for adding, finding and managing entries.",
        icon: "/images/projects/password-manager/icon.png",
        tech: ["c"],
        images: [
            {
                src: "/images/projects/password-manager/cover.png",
                alt: "Terminal menu listing password actions beside a pink padlock",
                caption: "Terminal menu design",
            },
            {
                src: "/images/projects/password-manager/source.png",
                alt: "C function printing six menu options for managing passwords",
                caption: "Rendering the menu in terminalUI.c",
            },
        ],
        repoUrl: "https://github.com/xaizko/passwordManager",
    },
    {
        id: "particle-sim",
        name: "Particle Sim",
        summary: "Draw 100 moving particles into orbit around the cursor.",
        description:
            "I wrote a 2D simulation in C using SDL3. Particles bounce off the window edges and accelerate toward the cursor while the mouse button is held. Within 50 pixels, the simulation redirects their velocity sideways to create an orbit around the pointer.",
        icon: "/images/projects/particle-sim/icon.png",
        tech: ["c"],
        images: [
            {
                src: "/images/projects/particle-sim/cover.png",
                alt: "Illustration of colored particle trails curving around a central point",
                caption: "Cursor attraction and orbital motion",
            },
            {
                src: "/images/projects/particle-sim/source.png",
                alt: "C code combining perpendicular motion with part of each particle’s previous velocity",
                caption: "Calculating orbital velocity in sim.c",
            },
        ],
        repoUrl: "https://github.com/xaizko/particleSim",
    },
    {
        id: "miners-haven-macro-v2",
        name: "Miner's Haven Macro V2",
        summary: "Detect in-game progress and automate rebirths in Miner’s Haven.",
        description:
            "I built a Python macro that watches a progress indicator to decide when to start a rebirth and reload a saved setup. It compares a sampled pixel with a target color using a configurable tolerance, so small color changes can still trigger the sequence.",
        icon: "/images/projects/miners-haven-macro-v2/icon.png",
        tech: ["python", "windows"],
        images: [
            {
                src: "/images/projects/miners-haven-macro-v2/cover.png",
                alt: "Progress bar and magnified pixel grid marking the sampled color",
                caption: "How the macro detects progress",
            },
            {
                src: "/images/projects/miners-haven-macro-v2/source.png",
                alt: "Python code sampling a screen pixel and measuring its distance from a target color",
                caption: "Checking color tolerance in detectProgress.py",
            },
        ],
        repoUrl: "https://github.com/xaizko/minersHavenMacroV2",
    },
] as const satisfies readonly Project[];