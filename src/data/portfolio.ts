export type SocialIcon =
  | "github"
  | "linkedin"
  | "x"
  | "instagram"
  | "medium"
  | "devto"
  | "email";

export interface SocialLink {
  label: string;
  url: string;
  icon: SocialIcon;
}

export interface Profile {
  name: string;
  role: string;
  pitch: string;
  primaryStack: string;
  badges: string[];
  links: SocialLink[];
}

export interface Article {
  title: string;
  url: string;
  summary: string;
  tags: string[];
  highlightBadge?: string;
  category?: string;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  architecture: string;
  techStack: string[];
  repoUrl: string;
  articleUrl?: string;
}

export interface OpenSourceContribution {
  entity: string;
  status: string;
  scope: string;
  url: string;
}

export interface TechGroup {
  category: string;
  skills: string[];
}

export interface PortfolioData {
  profile: Profile;
  articles: Article[];
  projects: Project[];
  openSource: OpenSourceContribution[];
  techMatrix: TechGroup[];
}

export const portfolioData: PortfolioData = {
  profile: {
    name: "Dev Dhanadiya",
    role: "Systems & Backend Engineer · Technical Writer",
    pitch:
      "Systems and backend engineer working with Go, TypeScript, Rust, and PostgreSQL. Contributor to AsyncAPI under the Linux Foundation. Technical writing indexed in build-your-own-x.",
    primaryStack: "Go · TS · Rust · C · PostgreSQL",
    badges: [
      "Linux Foundation Contributor (AsyncAPI)",
      "build-your-own-x Author (~560k★)",
      "Remote / Global",
    ],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/devxdh",
        icon: "github",
      },
      {
        label: "LinkedIn",
        url: "https://linkedin.com/in/devxdh",
        icon: "linkedin",
      },
      {
        label: "X",
        url: "https://x.com/devxdh",
        icon: "x",
      },
      {
        label: "Instagram",
        url: "https://instagram.com/devxdh",
        icon: "instagram",
      },
      {
        label: "Medium",
        url: "https://medium.com/@devdhanadiya07",
        icon: "medium",
      },
      {
        label: "Dev.to",
        url: "https://dev.to/devxdh",
        icon: "devto",
      },
      {
        label: "Email",
        url: "mailto:devdhanadiyawork@gmail.com",
        icon: "email",
      },
    ],
  },
  articles: [
    {
      title: "Building an HTTP Server from Scratch using TCP",
      url: "https://medium.com/@devdhanadiya07/building-http-from-scratch-using-tcp-f21fbe46fd5b",
      highlightBadge: "Indexed in build-your-own-x (~560k★)",
      summary:
        "RFC 7230 HTTP/1.1 parser and concurrent server built on raw TCP sockets in Go. Covers 4KB buffered line-scanning, stateful request parsing, and allocation benchmarks.",
      tags: ["Go", "Network Protocols", "RFC 7230", "Raw TCP"],
    },
    {
      title:
        "Why AI Coding Agents Break Git (And How edio Fixes It in Under 5 Milliseconds)",
      url: "https://medium.com/@devdhanadiya07/why-ai-coding-agents-break-git-and-how-edio-fixes-it-in-under-5-milliseconds-ebcfd705e57d",
      category: "DevTools & Git Internals",
      summary:
        "How concurrent agent file writes cause .git/index.lock contention, and how isolated index trees via GIT_INDEX_FILE keep commits under 5ms without corruption.",
      tags: ["Git Plumbing", "DevTools", "AI Workflows", "Go"],
    },
    {
      title: "Engineering DPDP-Compliant Data Erasure Mechanics",
      url: "https://medium.com/@devdhanadiya07/dpdp-erasure-vs-data-retention-laws-how-to-be-compliant-with-dpdp-it-pmla-etc-94496fdb0855",
      category: "Database Governance",
      summary:
        "Handling India's DPDP erasure requests alongside statutory data retention laws. Covers pg_catalog DAG dependency resolution, SKIP LOCKED job queues, and AES-256 key shredding.",
      tags: ["PostgreSQL Internals", "Concurrency", "Data Governance"],
    },
  ],
  projects: [
    {
      id: "dpdp-erasure-engine",
      slug: "devxdh/dpdp-erasure-engine",
      title: "DPDP Erasure Engine & Catalog Introspector",
      architecture:
        "Decoupled control and data planes. Resolves foreign-key trees from PostgreSQL system catalogs, masks PII via atomic vault transforms, and shreds keys with sub-15ms latency.",
      techStack: ["TypeScript", "Node.js", "PostgreSQL", "Docker"],
      repoUrl: "https://github.com/devxdh/dpdp-erasure-engine",
      articleUrl:
        "https://medium.com/@devdhanadiya07/dpdp-erasure-vs-data-retention-laws-how-to-be-compliant-with-dpdp-it-pmla-etc-94496fdb0855",
    },
    {
      id: "http-from-tcp",
      slug: "devxdh/http-from-tcp",
      title: "HTTP/1.1 Server from Raw TCP",
      architecture:
        "Standard-library HTTP/1.1 server over net.Listen. Uses a 4KB buffered streaming parser for headers and chunked bodies with per-connection goroutine dispatch.",
      techStack: ["Go", "Raw Sockets", "bufio", "Concurrency"],
      repoUrl: "https://github.com/devxdh/http-from-tcp",
      articleUrl:
        "https://medium.com/@devdhanadiya07/building-http-from-scratch-using-tcp-f21fbe46fd5b",
    },
    {
      id: "fero",
      slug: "devxdh/fero",
      title: "Fero (Bitcoin Protocol & Consensus Engine in Rust)",
      architecture:
        "Bitcoin node in Rust following Łukasz Hodyza's curriculum. Implements binary wire serialization, little-endian parsing, double-SHA256 and RIPEMD-160 address derivation, and a stack-based script evaluator.",
      techStack: ["Rust", "Cryptographic Primitives", "Binary Serialization"],
      repoUrl: "https://github.com/devxdh/fero",
    },
    {
      id: "edio",
      slug: "devxdh/edio",
      title: "edio (Isolated Git Index Manager for Autonomous Agents)",
      architecture:
        "CLI wrapper that prevents .git/index.lock collisions during concurrent agent commits by routing writes to isolated index trees via environment overrides in under 5ms.",
      techStack: ["Go", "Git Internals", "CLI", "Zlib"],
      repoUrl: "https://github.com/devxdh/edio",
      articleUrl:
        "https://medium.com/@devdhanadiya07/why-ai-coding-agents-break-git-and-how-edio-fixes-it-in-under-5-milliseconds-ebcfd705e57d",
    },
    {
      id: "ghsp",
      slug: "devxdh/ghsp",
      title: "ghsp (GitHub Security Peek)",
      architecture:
        "Offline CLI archiver for GitHub PRs, issues, force-push diffs, and collapsed bot threads using existing gh auth. Flags off-screen padded lines, hidden zero-width/bidi Unicode, and buried bot warnings.",
      techStack: ["Go", "Cobra CLI", "GitHub API", "Local Storage"],
      repoUrl: "https://github.com/devxdh/ghsp",
      articleUrl:
        "https://medium.com/@devdhanadiya07/how-to-save-and-archive-github-prs-and-issues-offline-before-they-disappear-30e33508bd5e",
    },
  ],
  openSource: [
    {
      entity: "AsyncAPI Initiative (The Linux Foundation)",
      status: "Contributor · Generator, Website, CLI & Docs",
      scope:
        "Contributed across the generator, website, CLI, and documentation: performance optimization, new features and language support, CI, integration testing, and security.",
      url: "https://github.com/asyncapi",
    },
  ],
  techMatrix: [
    {
      category: "Languages",
      skills: [
        "Go",
        "TypeScript",
        "JavaScript",
        "Rust",
        "C",
        "SQL (PostgreSQL dialect)",
      ],
    },
    {
      category: "Protocols & Networking",
      skills: [
        "HTTP/1.1 (RFC 7230)",
        "Raw TCP Socket I/O",
        "REST",
        "Webhooks",
        "Event Streams",
      ],
    },
    {
      category: "Data Layers & Internals",
      skills: [
        "PostgreSQL",
        "ACID Transactions",
        "Index Internals",
        "Concurrency Locks (SKIP LOCKED)",
        "DAG Dependency Resolution",
        "Redis",
      ],
    },
    {
      category: "Infrastructure & Tooling",
      skills: [
        "AWS (EC2 / Deployment)",
        "Docker (Multi-stage, Compose)",
        "Linux / POSIX Shell",
        "Git Object Store",
        "AsyncAPI Specs",
        "Cloudflare Pages Edge",
      ],
    },
  ],
};
