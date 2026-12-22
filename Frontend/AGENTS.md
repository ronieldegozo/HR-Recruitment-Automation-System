# Frontend agent instructions

Read [ARCHITECTURE.md](ARCHITECTURE.md) before changing the frontend.

- Work inside the owning feature under `src/features/`.
- Keep domain types independent of React, Next.js and HTTP.
- Put feature endpoints in `api.ts` and reusable infrastructure in `src/shared/`.
- Keep `app/` routes thin. Do not import features from shared infrastructure.
- Check backend contracts in `../Backend/API_REFERENCE.md` and Java resources.
- Trace errors through the feature, shared client, Next proxy and Quarkus.
- Never log credentials, tokens, request bodies or applicant information.
- Preserve role-based navigation and server-side authorization.
- Run `npm run typecheck`, `npm run check:architecture` and `npm run build` after changes.
- Report failed checks and unverified live API behavior.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
