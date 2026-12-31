# VEXNOVA LABS website — mandatory agent instructions

## Mandatory VEXNOVA skills-first gate

Before any substantive work, task-specific answer, research, code change, review, test, or delegation, every agent MUST:

1. Read this complete `AGENTS.md`, `README.md`, and [`docs/project-conventions.md`](docs/project-conventions.md), plus any docs relevant to the requested change.
2. Access https://github.com/exroeno-code/Vexnovalabs-A-Skills on current `main`.
3. Read the complete `docs/UNIVERSAL-AGENT-RULE.md`, `docs/AI-SKILLS-POLICY.md`, and full `docs/SKILL_INDEX.md`.
4. Read `ai-agent-engineering/vexnova-skill-routing-and-verification/SKILL.md` completely.
5. Search the full index; select the relevant web, React, TypeScript, design, accessibility, Supabase, security, testing, performance, and verification skills required by the task.
6. Read every selected `SKILL.md` fully and inspect required references/scripts before acting.
7. Pass this policy and selected skill list to all delegated agents and verify their work.
8. Report skills actually used, checks run, and limitations.

If the archive or a required skill cannot be accessed, stop substantive work and request access or a verified current copy. Do not claim skill use without reading it.

## Project-specific engineering rules

- Stack: Bun, TanStack Start, React, TypeScript, Tailwind CSS 4, Vite, Vitest, Supabase. Follow existing package scripts and conventions.
- Read and preserve the layout conventions in `docs/project-conventions.md`. Keep page composition in the established component structure and avoid unnecessary architecture changes.
- Do not edit generated files such as `src/routeTree.gen.ts` unless the generation workflow specifically requires it.
- Keep the archived demonstrations under `public/previews` isolated. Preserve their restrictive CSP and sandboxed iframe policy. Never add `allow-same-origin` to these demos.
- Preserve Supabase security boundaries: owner-scoped RLS, the existing private `public.profiles` contract, and display-name-only client updates. Never expose service-role keys or privileged credentials in browser code.
- Use public environment variables only where intended. Secrets belong in server-side secret storage.
- Keep current public claims accurate; do not present archived previews or unreleased capabilities as live services.
- Add or update tests for changed behavior. Run the most relevant Bun test, lint, build, and performance checks available; report anything skipped.

## Repository workflow

Inspect before editing. Use a focused feature branch, keep the diff small, update README/docs for material behavior or setup changes, verify the result, then merge into the configured default branch (`main`) after user authorization. Never deploy or change production services without explicit approval.
