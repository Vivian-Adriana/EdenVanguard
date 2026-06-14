# EdenVanguard — Implementation Memory

> This file survives context compression. Read it FIRST when resuming work.

## Project Overview

EdenVanguard is a decentralized agent system with two symbiotic components and a dedicated MCP tool layer:
- **Vanguard** — Discord-facing event gateway (thin: routes, validates, delegates)
- **Aegis** — Autonomous intelligence core (decision-making, VM sandbox, tool invocation)
- **Pterodactyl MCP Server** — Wraps Pterodactyl Application/Client API as MCP tools

**CRITICAL RULE**: Aegis NEVER calls Pterodactyl REST directly. ALL Pterodactyl ops go through `Aegis.mcp.invoke("tool_name")`.

## Project Location

- **Root**: `/home/z/my-project/edenvanguard/`
- **Docs**: `/home/z/my-project/edenvanguard/docs/` (blueprint documents 01-10)
- **Download**: `/home/z/my-project/download/` (deliverables)

## Architecture Summary

### Communication
- **NATS JetStream**: IPC bus between Vanguard <-> Aegis
- **MCP Protocol**: JSON-RPC 2.0 over stdio — Aegis <-> Pterodactyl MCP Server
- **Discord.js**: Vanguard <-> Discord Gateway

### Monorepo Structure
```
edenvanguard/
├── vanguard/          # Discord bot (Node.js, TypeScript, Discord.js)
│   └── src/
│       ├── gateway/   # WSS listeners, slash commands, modals, buttons
│       ├── detection/ # crashDetector, pasteLinkExtractor, forumWatcher
│       ├── ui/        # checkboxBuilder, modalDispatcher, buttonHandler
│       ├── ipc/       # NATS publisher/subscriber
│       └── db/        # Drizzle ORM client
├── aegis/             # Autonomous core (Node.js, TypeScript)
│   └── src/
│       ├── core/      # orchestrator, planner, executor, reporter
│       ├── mcp/       # MCP client manager, tool registry, circuit breaker
│       ├── inference/ # LLM client, 429 resilience, round-robin keys
│       ├── sandbox/   # VM sandbox executor, safety constraints
│       ├── skills/    # Skill engine, YAML frontmatter, dynamic tools
│       ├── cron/      # Deployment pipeline, telemetry, maintenance queue
│       ├── diagnostics/ # Crash analysis, log parsing
│       └── db/        # Drizzle ORM client
├── pterodactyl-mcp/   # MCP server wrapping Pterodactyl API
│   └── src/
│       ├── server.ts      # MCP server entry, tool registration
│       ├── auth/          # keyScopeResolver, credentialLoader, encryptor
│       ├── tools/         # All MCP tool implementations
│       ├── websocket/     # WebSocket client, JWT refresh, event stream
│       ├── rateLimiter/   # Per-key tracking, proactive throttle
│       ├── pagination/    # Auto-pagination for list endpoints
│       └── safety/        # pathSanitizer, commandBlocker, permissionGates
├── shared/            # Shared types, IPC envelopes, constants
│   └── src/
│       ├── types/     # ipc.ts, mcp.ts, pterodactyl.ts, discord.ts
│       ├── constants/ # NATS subjects, permission levels, error codes
│       └── utils/     # crypto, validation, redaction
├── infra/             # Docker, database migrations, NATS config
│   ├── docker/
│   ├── db/migrations/
│   └── nats/
├── docs/              # Blueprint documents (01-10)
├── .gitignore
├── .prettierrc
├── .eslintrc.cjs
├── tsconfig.base.json
├── package.json       # Workspace root
└── memory.md          # THIS FILE
```

### Database (PostgreSQL)
Key tables: api_keys, suggestion_threads, maintenance_queue, deployment_audit, rate_limit_events, skill_registry, cron_jobs, audit_log, **ptero_credentials** (NEW)

### Credential Model
- `ptero_credentials` table: credential_id UUID, credential_type ENUM(application/client), encrypted_token, token_nonce, token_tag, token_hash, description, server_scope JSONB, permissions JSONB, is_active, rate_limit_remaining, rate_limit_reset_at
- AES-256-GCM encryption at rest
- Application keys (ptla_): admin scope, all servers, used minimally
- Client keys (ptlc_): per-server scope, preferred
- Key rotation without restart; inactive keys preserved for audit

### Permission Gates
- **Safe**: List, read, start, restart, backup create, write config, upload mods
- **Gated** (confirm:true): Kill, delete files, restore backup, stop server, update build config
- **Excluded**: User CRUD, server create/delete/reinstall, allocation management, subuser management

### State Machines
- (A) Crash Log Troubleshooting: IDLE -> THREAD_CREATED -> DIAGNOSING -> RESOLVED
- (B) Partial Overlap Deduplication: NEW -> DUPLICATE_CHECK -> MERGE_PROPOSAL -> RESOLVED
- (C) Cron Deployment: PENDING -> STAGING -> READY -> EXECUTING -> COMPLETED/FAILED/ROLLED_BACK

## Implementation Phases

| Phase | Description | Status |
|-------|-------------|--------|
| 0 | Repository bootstrap, git workflow, monorepo scaffolding, Docker/dev infra, DB migrations | IN PROGRESS |
| 1 | Pterodactyl MCP server core, auth, rate limiting, websocket/JWT refresh | PENDING |
| 2 | MCP tool implementations | PENDING |
| 3 | Vanguard Discord gateway | PENDING |
| 4 | Aegis orchestrator, planner, executor, reporter, MCP client manager | PENDING |
| 5 | Crash diagnostics | PENDING |
| 6 | Suggestion deduplication and admin review flow | PENDING |
| 7 | Deployment pipeline and maintenance queue | PENDING |
| 8 | Skill engine and dynamic tooling | PENDING |
| 9 | Hardening, tests, and integration polish | PENDING |
| 10 | Release engineering, patch generation, rollback verification | PENDING |

## Git Commit Standards

- Conventional Commits: `type(scope): description`
- Types: feat, fix, docs, refactor, test, chore, ci, perf, revert
- Every commit = complete logical unit (never WIP)
- Include architectural reasoning in body when non-obvious
- Secret detection hook: scan for ptla_, ptlc_, sk-, xai-, gsk_, ENCRYPTION_KEY

## Key Technical Decisions

1. MCP Purity: Aegis NEVER calls Pterodactyl REST directly — only through MCP
2. Dual credential modes in ptero_credentials: application (ptla_) and client (ptlc_)
3. WebSocket JWT auto-refresh at 8 minutes (10-min expiry)
4. Rate limit tracking: proactive throttle at 20 remaining
5. Backup before every deployment; automatic rollback on failure
6. Zero-player gate for deployments (admin can override)
7. Drizzle ORM for database access
8. NATS JetStream for IPC between Vanguard and Aegis

## Last Action

- Created memory.md
- Starting Phase 0: git init, monorepo scaffolding
