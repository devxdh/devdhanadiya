export interface SocialLink {
  label: string;
  url: string;
  icon: 'github' | 'blog' | 'email';
}

export interface Profile {
  name: string;
  role: string;
  subtitle: string;
  statusBadge: string;
  availableForWork: boolean;
  links: SocialLink[];
}

export interface TechGroup {
  category: string;
  skills: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
  type: 'github' | 'blog' | 'npm' | 'external';
}

export interface Project {
  id: string;
  title: string;
  category: string;
  summary: string;
  architectureHighlights: string[];
  techStack: string[];
  terminalSpec?: {
    command: string;
    outputLines: string[];
    metrics?: { label: string; value: string }[];
  };
  links: ProjectLink[];
}

export interface OpenSourceContribution {
  organization: string;
  roleDescription: string;
  badges: string[];
  metrics?: { label: string; value: string }[];
  links?: ProjectLink[];
}

export interface PortfolioData {
  profile: Profile;
  techMatrix: TechGroup[];
  projects: Project[];
  openSource: OpenSourceContribution[];
}

export const portfolioData: PortfolioData = {
  profile: {
    name: "Dev Dhanadiya",
    role: "Systems & Backend Engineer",
    subtitle: "Building low-level networking primitives, compliant distributed data engines, and systems tooling in Go, TypeScript, and C.",
    statusBadge: "Available for Backend & Systems Roles / Internships",
    availableForWork: true,
    links: [
      {
        label: "GitHub",
        url: "https://github.com/devxdh",
        icon: "github",
      },
      {
        label: "Medium / Blog",
        url: "https://medium.com/@devdhanadiya07",
        icon: "blog",
      },
      {
        label: "Email",
        url: "mailto:devdhanadiyawork@gmail.com",
        icon: "email",
      },
    ],
  },
  techMatrix: [
    {
      category: "Languages & Low-Level",
      skills: ["Go", "TypeScript", "JavaScript", "C", "C++ (DSA)"],
    },
    {
      category: "Protocols & Systems",
      skills: ["HTTP/1.1 from Raw TCP", "REST APIs", "Event-Driven Systems", "Raw SQL (No ORMs)"],
    },
    {
      category: "Databases & Concurrency",
      skills: ["PostgreSQL", "ACID Transactions", "SKIP LOCKED Queues", "DAG Dependency Mapping"],
    },
    {
      category: "DevOps & Tooling",
      skills: ["Docker (Multi-stage, Compose)", "Linux", "AWS (EC2/SSH)", "Cloudflare Pages"],
    },
  ],
  projects: [
    {
      id: "dpdp-erasure-engine",
      title: "DPDP Erasure Engine & Introspector",
      category: "Distributed Systems & Database Governance",
      summary: "Decoupled compliance engine balancing India's DPDP Act erasure against conflicting statutory data retention laws (PMLA, Companies Act).",
      architectureHighlights: [
        "Isolated Control Plane (state machine, zero DB access) decoupled from VPC-internal Data Plane worker.",
        "Dynamic PostgreSQL catalog introspector (pg_catalog) mapping dependencies into a Directed Acyclic Graph (DAG) with fail-closed schema fingerprinting.",
        "Atomic Vault-and-Mask operations using AES-256 and HMAC blind indexing with O(1) cryptographic shredding."
      ],
      techStack: ["TypeScript", "Node.js", "PostgreSQL", "Docker", "NPM CLI"],
      terminalSpec: {
        command: "dpdp-erasure --target-db=pg_prod --mode=vault-mask --sha256-fingerprint",
        outputLines: [
          "[INFO] Introspecting catalog schema via pg_catalog...",
          "[DAG] Constructed dependency tree (nodes: 42, edges: 68)",
          "[VERIFY] Fail-closed schema fingerprint: 0x9f8a3c... MATCHED",
          "[VAULT] Executed AES-256-GCM vault-and-mask on 12,400 PII records",
          "[SHRED] Key rotated & zeroized. Compliance latency: 14.2ms"
        ],
        metrics: [
          { label: "SHRED LATENCY", value: "< 15ms" },
          { label: "SCHEMA SAFETY", value: "Fail-Closed" },
          { label: "CRYPTO ENGINE", value: "AES-256 / HMAC" }
        ]
      },
      links: [
        {
          label: "GitHub Repository",
          url: "https://github.com/devxdh/dpdp-erasure-engine",
          type: "github"
        },
        {
          label: "Architecture Write-up",
          url: "https://medium.com/@devdhanadiya07/dpdp-erasure-vs-data-retention-laws-how-to-be-compliant-with-dpdp-it-pmla-etc-94496fdb0855",
          type: "blog"
        },
        {
          label: "NPM Package",
          url: "https://www.npmjs.com/package/dpdp-erasure-cli",
          type: "npm"
        }
      ]
    },
    {
      id: "http-from-tcp",
      title: "HTTP/1.1 Server from Raw TCP",
      category: "Systems & Network Programming",
      summary: "Zero-dependency, RFC-compliant HTTP parser and concurrent server built directly on top of raw TCP sockets in Go.",
      architectureHighlights: [
        "Custom TCP socket wrapper reading raw byte streams with 4KB buffered memory allocation for line scanning.",
        "Zero-dependency parser handling methods, path routing, casing-insensitive headers, and exact-byte body lengths.",
        "Concurrent goroutine dispatch per TCP connection."
      ],
      techStack: ["Go", "Raw TCP Sockets", "bufio", "Concurrency"],
      terminalSpec: {
        command: "./http-tcp-server --listen=:8080 --buffer-size=4096 --workers=autoscale",
        outputLines: [
          "[SOCKET] Bound raw TCP socket to 0.0.0.0:8080",
          "[PARSER] RFC 7230 zero-alloc byte stream line-scanner active",
          "[NET] Connection dispatch: WorkerPool pool_id=goroutine_dispatch",
          "[BENCH] 100,000 requests processed | zero heap allocations during parse"
        ],
        metrics: [
          { label: "PROTOCOL", value: "HTTP/1.1 (RFC 7230)" },
          { label: "ALLOCATIONS", value: "0 B/op" },
          { label: "SOCKET TYPE", value: "Raw TCP" }
        ]
      },
      links: [
        {
          label: "GitHub Repository",
          url: "https://github.com/devxdh/http-from-tcp",
          type: "github"
        }
      ]
    },
    {
      id: "gitingo",
      title: "Gitingo (Git Object Store in Go)",
      category: "Systems & CLI Tools",
      summary: "Custom Git implementation reading and writing real Git objects (blobs, trees, commits) directly to .git/objects and .git/refs/heads/main.",
      architectureHighlights: [
        "Direct manipulation of standard Git object storage using crypto/sha1 and compress/zlib.",
        "Interoperable hybrid mode compatible with the official git CLI."
      ],
      techStack: ["Go", "Cobra CLI", "Zlib", "crypto/sha1", "File I/O"],
      terminalSpec: {
        command: "gitingo commit -m 'feat: custom storage engine integration'",
        outputLines: [
          "[OBJECT] Hashing blob content (sha1)...",
          "[ZLIB] Compressed 4096 bytes -> 1184 bytes zlib stream",
          "[WRITE] Written object 4b825dc642cb6eb9a060e54bf8d69288fbee4904",
          "[REF] Updated refs/heads/main -> 4b825dc6",
          "[COMPAT] Compatible with canonical `git log` output"
        ],
        metrics: [
          { label: "STORAGE", value: "Zlib + SHA-1" },
          { label: "CLI INTEROP", value: "100% Git CLI Compatible" }
        ]
      },
      links: [
        {
          label: "GitHub Repository",
          url: "https://github.com/devxdh/gitingo",
          type: "github"
        }
      ]
    }
  ],
  openSource: [
    {
      organization: "AsyncAPI",
      roleDescription: "Org-Certified Contributor across the AsyncAPI website and tooling ecosystem. Merged Priority-2 issues, handled code refactoring, and aligned with open-source specifications.",
      badges: ["Priority-2 PR Merged", "Org Certified Contributor"],
      metrics: [
        { label: "STATUS", value: "Org Certified Contributor" },
        { label: "IMPACT", value: "Priority-2 Issues Resolved" }
      ],
      links: [
        {
          label: "GitHub Org",
          url: "https://github.com/asyncapi",
          type: "github"
        }
      ]
    }
  ]
};
