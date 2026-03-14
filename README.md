# demo1

Scaffolded by Shipyard with profile `saas`.

## Getting Started

```bash
pnpm install
pnpm build
pnpm test
pnpm dev
```

## Services

- **gateway** — port 4000
- **iam** — port 4001

## Architecture

This project uses a federated GraphQL architecture with:
- **Gateway** — Mercurius federation gateway composing all subgraph schemas
- **Subgraphs** — Independent services exposing federated GraphQL endpoints
- **Shared packages** — `common` (utilities) and `domain` (type definitions)

## Manifest

See `shipyard.manifest` for the full list of applied catalog patterns and capabilities.
