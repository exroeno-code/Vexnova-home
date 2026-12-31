# Contributing to VEXNOVA Home

VEXNOVA Home is a public-facing website. Contributions must preserve user trust, accessibility, security boundaries, accurate public claims, and production reliability.

## Mandatory rules

- Do not push directly to `main`; all changes require a focused pull request.
- Do not merge your own pull request. Obtain maintainer review and wait for required checks to pass.
- Do not deploy, alter hosting, change DNS, modify custom-domain email, rotate integrations, or change production configuration without explicit maintainer authorization.
- Never commit secrets, service-role keys, tokens, credentials, personal data, or private customer information.
- Preserve Supabase owner-scoped RLS, private profile boundaries, server-side secret handling, and the archived preview CSP/sandbox policy. Never add `allow-same-origin` to archived demos.
- Do not claim unreleased capabilities, archived previews, metrics, partnerships, or production status that cannot be verified.
- Preserve keyboard access, visible focus, semantic headings, readable contrast, descriptive image alternatives, reduced-motion behavior, and responsive layouts.

## Required pull-request content

Describe the user-facing impact, exact routes or components changed, security/privacy implications, accessibility considerations, and any manual review required. Keep changes narrowly scoped and update documentation when behavior or setup changes.

## Required verification

Run the relevant commands from `package.json`, including:

```bash
bun run lint
bun run test
bun run build
```

Report the exact results. Add or update tests for changed behavior. A passing build or test suite does not replace security review, accessibility review, or production approval.

## Dependencies and assets

Review dependency provenance, license, maintenance status, and bundle impact before adding packages. Use the established media conventions and verify image paths, alt text, external links, and route behavior. Do not add large binaries or copied assets without confirming their source and license.

Follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) and [SECURITY.md](SECURITY.md).
