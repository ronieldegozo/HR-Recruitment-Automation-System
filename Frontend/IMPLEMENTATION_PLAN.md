# RecruitFlow frontend

## Scope

Build a responsive Next.js interface connected to the Quarkus API described in ../Backend/API_REFERENCE.md and ../Backend/SAMPLE_API_CALLS.md.

- Shared login for Super Admin, Manager, Team Lead and Recruiter.
- Role-based navigation and dashboards with light and dark themes.
- Super Admin lists recruiters, creates users, changes roles and deletes users.
- Manager manages owned stores, transfers ownership and assigns or unassigns Team Leads and Recruiters.
- Team Lead views assigned stores, recruiters and recruiter progress.
- Recruiter gets a basic dashboard and self-reported progress tools. Applicant and AI-extracted data views are deferred until authorized APIs exist.
- Show loading, empty and error states. Confirm destructive actions.

## API boundaries

Quarkus enforces authorization. The current API has no general user directory or manager-accessible full recruiter directory. Managers see available recruiters and store assignments. Role changes and deletions for other users require their user ID.

## Verification

Run npm run typecheck and npm run build. Set API_BASE_URL to the Quarkus address. Live API testing requires running Quarkus and valid accounts for each role.
