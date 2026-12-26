# Graphify: the project's knowledge graph

Graphify (github.com/Graphify-Labs/graphify, v0.9.133) maps this repo's code and Markdown docs into a graph that agents query instead of searching files one by one. The skill lives in `.claude/skills/graphify/`.

## How it is set up here
- The CLI is installed with `uv tool install graphifyy`, so `graphify` works from any folder. Its auto-run hooks (before every read/search) and the background MCP server are **not** installed.
- `.graphifyignore` skips `node_modules/`, `.next/`, the other skills, `public/` and lock files.
- The graph is written to `graphify-out/` in the repo (ignored by Git).

## Commands
```bash
graphify update .                       # rebuild after code changes (local, no AI cost)
graphify query "how does the quote form save a lead"
graphify affected "MediaShell()"        # what depends on a component
graphify path "QuoteWizard()" "leads"   # how two things connect
graphify explain "ServiceTemplate()"
```

Outputs: `graphify-out/GRAPH_REPORT.md` (summary), `graph.html` (clickable map), `graph.json`.

Markdown docs are mapped by structure (headings and links). A deeper semantic pass over docs needs an AI key (`graphify extract`) and was not run.
