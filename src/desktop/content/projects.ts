export const technologies = {
    asm: { label: "ASM", logo: "/images/tech/asm.svg"},
    c: { label: "C", logo: "/images/tech/c.svg"},
    cpp: { label: "C++", logo: "/images/tech/cpp.svg"},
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
        summary: "A quantitative trading simulator built with a Rust backend and React frontend.",
        description:
            "Quant Bro is a solana powered crypto trading simulated network. It allows players to expereicen live crypto trading in order to learn!",
        icon: "/images/projects/quant-bro/icon.png",
        tech: ["typescript", "react", "rust", "solana"],
        images: [
            {
                src: "/images/projects/quant-bro/cover.png",
                alt: "Quant Bro simulator artwork",
                caption: "Start screen artwork",
            },
            {
                src: "/images/projects/quant-bro/source.png",
                alt: "Quant Bro Rust source code in lib.rs",
                caption: "Core simulator logic in lib.rs",
            },
        ],
        repoUrl: "https://github.com/xaizko/QuantBroSimulator",
    },
] as const satisfies readonly Project[];