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
export GRAPHIFY_OUT="C:\Users\94591\AppData\Local\Temp\claude\s\051958069582\scratchpad\gout"
G="C:/Users/94591/AppData/Local/Temp/claude/s/051958069582/scratchpad/gfy/Scripts/graphify.exe"
"$G" query "<question>" --budget 800
"$G" affected "ComponentName()"
"$G" explain "ComponentName()"
```
Then open only the files it names, and only the lines needed (`offset`/`limit`). Run `"$G" update .` after code changes.

## Keep outputs small
- Pipe long commands through `tail`/`grep`; never print full build logs, JSON dumps or file lists.
- Prefer `get_page_text`/`read_page` or a JS check over screenshots; take screenshots at scale 0.4–0.5 and only when layout must be seen.
- Edit files with small targeted edits instead of rewriting whole files.
- Don't re-read a file you just wrote.

## Sessions
Start a new session for each phase. Hand over through `MASTER_PLAN.md`, memory and the graph instead of a long chat history.
