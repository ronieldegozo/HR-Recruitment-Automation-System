# RecruitFlow frontend

A responsive Next.js workspace connected to the Quarkus API.

## Run locally

The default backend is the Render deployment at
`https://hr-recruitment-automation-system.onrender.com`.
The frontend runs locally on port 3000.

```powershell
cd Frontend
npm ci
npm run dev
```

Open http://localhost:3000 and sign in with an existing account.

The browser sends requests to the local Next.js proxy. For example,
`/api/backend/api/v1/auth/login` is forwarded to
`https://hr-recruitment-automation-system.onrender.com/api/v1/auth/login`.

## Change the backend

Set `API_BASE_URL` in `Frontend/.env.local` to override the default. Use the
server origin only, without `/api/v1` or `/auth/login`.

```dotenv
API_BASE_URL=http://localhost:8080
```

Restart Next.js after changing the value. For a local Quarkus backend, follow
[Backend/RUN_BACKEND.md](../Backend/RUN_BACKEND.md). Requests to the Render
backend can change live data when you use write actions.

## Workspace access

- Super Admin can create accounts, change roles, delete accounts and view the Manager and Recruiter directories.
- Manager can manage owned stores, assign Team Leads and Recruiters, transfer stores and view available recruiters.
- Team Lead can view assigned stores, recruiters and their progress.
- Recruiter can submit and view self-reported progress. Applicant and AI-extracted data screens are deferred.

The Super Admin directories use `GET /api/v1/admin/managers` and `GET /api/v1/admin/recruiters`. The Manager directory requires the updated Quarkus backend. If Render returns 404 for the Manager route, deploy the updated backend or point `API_BASE_URL` at the locally running Quarkus server and restart Next.js. Other admin accounts can be managed by UUID.

The theme switch saves the light or dark preference locally. The access token is kept in browser session storage until sign-out or expiry. Sign in again after expiry or a role change. Quarkus enforces permissions.

## Checks

```powershell
npm run typecheck
npm run check:architecture
npm run build
```

See [ARCHITECTURE.md](ARCHITECTURE.md) for request tracing and the Codex maintainer, [AGENTS.md](AGENTS.md) for editing guidance, and the [backend API reference](../Backend/API_REFERENCE.md) for contracts.
