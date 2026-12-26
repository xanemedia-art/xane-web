# Xane web: working rules (keep usage low)

@AGENTS.md

## Where things are
- Plan and phase status: `MASTER_PLAN.md`. Product facts: `PRODUCT.md`. Voice: `content-brief/VOICE.md`.
- All page copy: `src/content/copy/*.ts`. Page list and slugs: `src/content/sitemap.ts`.
- Media pages: `src/app/(media)/`, frame `src/components/media/MediaShell.tsx`, kit `Kit.tsx`.
- Experiences pages: `src/app/(experiences)/experiences/`, frame `src/components/experiences/ExpShell.tsx`, kit `ExpKit.tsx`.
- Forms save via `src/app/actions/leads.ts` (Supabase `leads`).

## Find code through the graph first
The project is mapped by Graphify (`docs/GRAPHIFY.md`). Before reading or searching many files, query the graph:
```bash
graphify query "<question>" --budget 800
graphify affected "ComponentName()"
graphify explain "ComponentName()"
```
Then open only the files it names, and only the lines needed (`offset`/`limit`). Run `graphify update .` after code changes.

## Keep outputs small
- Pipe long commands through `tail`/`grep`; never print full build logs, JSON dumps or file lists.
- Prefer `get_page_text`/`read_page` or a JS check over screenshots; take screenshots at scale 0.4–0.5 and only when layout must be seen.
- Edit files with small targeted edits instead of rewriting whole files.
- Don't re-read a file you just wrote.

## Sessions
Start a new session for each phase. Hand over through `MASTER_PLAN.md`, memory and the graph instead of a long chat history.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, use the graph before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. For a precise structural lookup, run a terse `file:line` command — `graphify def NAME`, `graphify callers NAME` / `graphify callees NAME` (add `--depth 3` for callers of callers), `graphify chain FROM TO`, `graphify importers FILE`, `graphify tests NAME`, or `graphify outline FILE`; `callers` already cross-checks with rg, so do not grep again to confirm. Use `graphify query "<question>"` for a broad question about how a feature spans files. Read raw files only for the lines these commands point to. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.
