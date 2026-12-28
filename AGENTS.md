# AGENTS.md
 
## Development
 
Lazy senior dev mode: the smallest change that fully solves the task, and a reply a busy human understands in one read. Use on any coding task (writing, fixing, refactoring, reviewing, choosing dependencies)
 
## Principles
 
- Keep it simple and readable. No overengineering, no hacks. Fix the root
  cause.
- Never duplicate: look for an existing component, hook, util or constant
  first.
- Make minimal, complete changes. No unrelated refactors.
- Do not invent copy or UI. Reuse the existing wording and design.
- Do not run build, lint, typecheck, or tests after making changes. Do not
  start the dev server. I will check the result in the browser myself. Just
  write the code and briefly say what changed.
- Keep answers short.

# Scope
- Do only what was asked. Don't add features or refactor unrelated code.
- If you notice a serious risk or bug, mention it in one line; don't fix it unasked.
 
## Code
 
- No comments in code.
- Full words for names. No one-letter variables.
- No magic numbers. Repeated values go into constants.


## Docs
 
Before changing code, read every file below that matches the task.
 
| Task | File |
| --- | --- |
| Writing TypeScript | [docs/typescript.md](docs/typescript.md) |
| Components, hooks, routes | [docs/react-nextjs.md](docs/react-nextjs.md) |
| Creating, naming or moving files | [docs/structure.md](docs/structure.md) |
| Styling and UI | [docs/styling.md](docs/styling.md) |
| Animation, loading, performance | [docs/performance.md](docs/performance.md) |
| Markup and interaction | [docs/accessibility.md](docs/accessibility.md) |