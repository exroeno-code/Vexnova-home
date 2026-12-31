# Security Policy

VEXNOVA Home is a public-facing TanStack Start, React, TypeScript, Vite, and Supabase website. Security reports are handled privately and must not be disclosed publicly before maintainer review.

## Reporting

Report suspected vulnerabilities through the repository maintainer contact options on the VEXNOVA LABS GitHub profile. Include the affected route, component, dependency, configuration, or commit; impact; safe reproduction steps; and a suggested mitigation if known. Do not include secrets, personal data, or weaponizable exploit details in a public issue or pull request.

## Strict security requirements

- Never commit Supabase service-role keys, API keys, tokens, passwords, private keys, session data, or customer information.
- Keep privileged operations server-side and preserve owner-scoped RLS and profile privacy boundaries.
- Treat user-controlled content, URLs, uploads, and external responses as untrusted input.
- Preserve CSP and sandbox restrictions for archived previews; never add `allow-same-origin` to those iframes.
- Do not weaken authentication, authorization, validation, dependency, CSP, or privacy controls to unblock development.
- Review dependency and asset provenance, licenses, and known risks before adoption.
- Production, hosting, DNS, email, integration, data-export, account, payment, and deployment changes require explicit maintainer approval.
- Security fixes must include regression coverage or a documented reason why automated coverage is not appropriate.

The current `main` branch is the supported target unless the repository README states otherwise. No formal response-time SLA is published. Passing lint, tests, or a build is not a security certification or production approval.
