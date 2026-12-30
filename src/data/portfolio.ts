export interface SocialLink {
  label: string;
  url: string;
}

export interface Profile {
  name: string;
  links: SocialLink[];
}

export interface ArticleLink {
  label: string;
  url: string;
}

export interface Article {
  source: string;
  title: string;
  url: string;
  summary: string;
  note?: string;
  noteUrl?: string;
  extraLinks?: ArticleLink[];
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  tag?: string;
  meta: string;
  stars?: number;
  note?: string;
  noteUrl?: string;
  featured?: boolean;
  summary: string;
  links: ProjectLink[];
}

export interface OpenSourceContribution {
  entity: string;
  summary: string;
  url: string;
  linkLabel: string;
}

export interface TechGroup {
  category: string;
  skills: string;
}

export interface PortfolioData {
  profile: Profile;
  projects: Project[];
  articles: Article[];
  openSource: OpenSourceContribution[];
  techMatrix: TechGroup[];
}

export function getPortfolioData(tokrimStars: number): PortfolioData {
  return {
    profile: {
      name: "Dev Dhanadiya",
      links: [
        {
          label: "GitHub",
          url: "https://github.com/devxdh",
        },
        {
          label: "X",
          url: "https://x.com/devxdh",
        },
        {
          label: "LinkedIn",
          url: "https://linkedin.com/in/devxdh",
        },
        {
          label: "Medium",
          url: "https://medium.com/@devdhanadiya07",
        },
        {
          label: "Dev.to",
          url: "https://dev.to/devxdh",
        },
        {
          label: "Email",
          url: "mailto:devdhanadiyawork@gmail.com",
        },
      ],
    },
    projects: [
      {
        id: "tokrim",
        title: "tokrim",
        tag: "tkr",
        meta: "Rust",
        stars: tokrimStars,
        featured: true,
        summary:
          "CLI output compactor for coding agents. Trims noisy gh, curl, and CI logs locally while keeping valid JSON, errors, and .raw recovery files.",
        links: [
          { label: "GitHub", url: "https://github.com/devxdh/tokrim" },
          {
            label: "Benchmark report",
            url: "https://devxdh.github.io/cli-token-savers/",
          },
          {
            label: "Article",
            url: "https://medium.com/@devdhanadiya07/your-ai-agent-is-wasting-90-of-its-tokens-on-gh-and-curl-51e53bbe0d96",
          },
        ],
      },
      {
        id: "memflush",
        title: "memflush",
        tag: "mfl · v0.5.0",
        meta: "Rust",
        featured: true,
        summary:
          "Deterministic local HTTP proxy that caps coding-agent prompt growth with baseline masking and cooldown-gated cliff flushes without breaking prefix caches.",
        links: [
          { label: "GitHub", url: "https://github.com/devxdh/memflush" },
          { label: "Writeup", url: "https://devxdh.github.io/memflush/" },
        ],
      },
      {
        id: "dpdp-erasure-engine",
        title: "dpdp-erasure-engine",
        meta: "TypeScript · PostgreSQL",
        featured: true,
        summary:
          "Catalog introspector and erasure engine resolving PostgreSQL foreign-key graphs via pg_catalog, SKIP LOCKED job queues, vault-and-masking, and AES-256 key shredding.",
        links: [
          {
            label: "GitHub",
            url: "https://github.com/devxdh/dpdp-erasure-engine",
          },
          {
            label: "Article",
            url: "https://medium.com/@devdhanadiya07/dpdp-erasure-vs-data-retention-laws-how-to-be-compliant-with-dpdp-it-pmla-etc-94496fdb0855",
          },
        ],
      },
      {
        id: "http-from-tcp",
        title: "http-from-tcp",
        meta: "Go",
        note: "Indexed in build-your-own-x (572k stars)",
        noteUrl:
          "https://github.com/codecrafters-io/build-your-own-x/blob/master/README.md?plain=1#L477",
        summary:
          "RFC 7230 HTTP/1.1 server built over raw TCP sockets using a 4KB buffered streaming parser with zero net/http usage. Companion tutorial is indexed in build-your-own-x (572k stars).",
        links: [
          { label: "GitHub", url: "https://github.com/devxdh/http-from-tcp" },
          {
            label: "Medium",
            url: "https://medium.com/@devdhanadiya07/building-http-from-scratch-using-tcp-f21fbe46fd5b",
          },
          {
            label: "Dev.to",
            url: "https://dev.to/devxdh/building-an-http-server-from-scratch-using-tcp-5ehb",
          },
          {
            label: "build-your-own-x listing",
            url: "https://github.com/codecrafters-io/build-your-own-x/blob/master/README.md?plain=1#L477",
          },
        ],
      },
      {
        id: "fero",
        title: "fero",
        meta: "Rust",
        summary:
          "From-scratch Bitcoin-like blockchain implementation in Rust (UTXO model, Proof-of-Work, secp256k1 ECDSA, CBOR P2P networking over TCP, miner, and interactive wallet) following Łukasz Hozda's Building Bitcoin in Rust.",
        links: [{ label: "GitHub", url: "https://github.com/devxdh/fero" }],
      },
      {
        id: "edio",
        title: "edio",
        meta: "Go",
        summary:
          "Git CLI wrapper preventing .git/index.lock collisions across concurrent coding agents by routing writes to isolated index trees via GIT_INDEX_FILE in under 5ms.",
        links: [
          { label: "GitHub", url: "https://github.com/devxdh/edio" },
          {
            label: "Article",
            url: "https://medium.com/@devdhanadiya07/why-ai-coding-agents-break-git-and-how-edio-fixes-it-in-under-5-milliseconds-ebcfd705e57d",
          },
        ],
      },
      {
        id: "ghsp",
        title: "ghsp",
        meta: "Go",
        summary:
          "Offline archiver for GitHub PRs, issues, force-push diffs, and collapsed review threads using existing gh auth. Flags hidden Unicode, padded lines, and CI edits.",
        links: [
          { label: "GitHub", url: "https://github.com/devxdh/ghsp" },
          {
            label: "Article",
            url: "https://medium.com/@devdhanadiya07/how-to-save-and-archive-github-prs-and-issues-offline-before-they-disappear-30e33508bd5e",
          },
        ],
      },
      {
        id: "gitingo",
        title: "gitingo",
        tag: "gig",
        meta: "Go",
        summary:
          "Minimal remake of Git internals in Go creating real blob, tree, and commit objects with zlib compression and SHA-1 hashing, compatible with official git.",
        links: [{ label: "GitHub", url: "https://github.com/devxdh/gitingo" }],
      },
    ],
    articles: [
      {
        source: "Medium",
        title: "Building an HTTP Server from Scratch using TCP",
        url: "https://medium.com/@devdhanadiya07/building-http-from-scratch-using-tcp-f21fbe46fd5b",
        note: "Indexed in build-your-own-x (572k stars)",
        noteUrl:
          "https://github.com/codecrafters-io/build-your-own-x/blob/master/README.md?plain=1#L477",
        summary:
          "RFC 7230 HTTP/1.1 parser and concurrent server over raw TCP sockets in Go.",
        extraLinks: [
          {
            label: "Read on Dev.to",
            url: "https://dev.to/devxdh/building-an-http-server-from-scratch-using-tcp-5ehb",
          },
          {
            label: "build-your-own-x listing",
            url: "https://github.com/codecrafters-io/build-your-own-x/blob/master/README.md?plain=1#L477",
          },
        ],
      },
      {
        source: "Dec 2026 · Report",
        title: "tokrim report: CLI token savers after JetBrains and Quesma",
        url: "https://devxdh.github.io/cli-token-savers/",
        summary:
          "Why byte cuts differ from billed cost cuts, with paired benchmark results for a shell-only output compactor.",
      },
      {
        source: "Medium",
        title: "Your AI Agent Is Wasting 90% of Its Tokens on gh and curl",
        url: "https://medium.com/@devdhanadiya07/your-ai-agent-is-wasting-90-of-its-tokens-on-gh-and-curl-51e53bbe0d96",
        summary:
          "How raw GitHub CLI and curl output fills agent context windows and how tkr trims noise while keeping valid JSON.",
      },
      {
        source: "Dec 2026 · Writeup",
        title:
          "memflush writeup: capping coding-agent prompt growth without breaking prefix caches",
        url: "https://devxdh.github.io/memflush/",
        summary:
          "Design notes, wire-format boundaries, and paired A/B evaluation of a local Rust HTTP proxy for API-key coding agents.",
      },
      {
        source: "Medium",
        title: "Engineering DPDP-Compliant Data Erasure Mechanics",
        url: "https://medium.com/@devdhanadiya07/dpdp-erasure-vs-data-retention-laws-how-to-be-compliant-with-dpdp-it-pmla-etc-94496fdb0855",
        summary:
          "Handling erasure requests alongside statutory retention laws via pg_catalog dependency resolution, SKIP LOCKED queues, and key shredding.",
      },
      {
        source: "Medium",
        title:
          "Why AI Coding Agents Break Git (And How edio Fixes It in Under 5 Milliseconds)",
        url: "https://medium.com/@devdhanadiya07/why-ai-coding-agents-break-git-and-how-edio-fixes-it-in-under-5-milliseconds-ebcfd705e57d",
        summary:
          "Preventing .git/index.lock contention during parallel agent runs with isolated GIT_INDEX_FILE trees.",
      },
    ],
    openSource: [
      {
        entity: "AsyncAPI Initiative (Linux Foundation)",
        summary:
          "8 merged PRs across the organization, including 5 in asyncapi/generator. Built end-to-end tests with Microcks, Kafka, and WebSocket, plus CI checks for security including force-push detection and CodeRabbit security highlights.",
        url: "https://github.com/asyncapi",
        linkLabel: "View on GitHub",
      },
    ],
    techMatrix: [
      {
        category: "Languages",
        skills: "TypeScript, Go, Rust, C, SQL (PostgreSQL)",
      },
      {
        category: "Systems & Data",
        skills: "PostgreSQL, Redis, Git object store",
      },
      {
        category: "Protocols",
        skills: "HTTP/1.1 (RFC 7230), raw TCP sockets, REST, webhooks, AsyncAPI, MCP",
      },
      {
        category: "Infrastructure",
        skills: "Linux, shell scripting, Docker, AWS, Cloudflare",
      },
    ],
  };
}
