# Local API testing

## Start the backend

Open PowerShell in the repository's `Backend` folder.

```powershell
cd 'C:\Users\pc\Desktop\MyPortfolio\HR Recruitment Automation System\Backend'
```

Set credentials in the same PowerShell session that will start Quarkus. Use the password for the restricted database role configured in `src/main/resources/application.properties`.

```powershell
function Set-SessionSecret([string]$Name, [string]$Prompt) {
    $secureValue = Read-Host $Prompt -AsSecureString
    try {
        $value = [System.Net.NetworkCredential]::new('', $secureValue).Password
        [Environment]::SetEnvironmentVariable($Name, $value, 'Process')
    } finally {
        $secureValue.Dispose()
        $value = $null
    }
}

$env:SUPABASE_URL = 'https://wnoqqpmbtlljivyxjhkq.supabase.co'
$env:SUPABASE_PUBLISHABLE_KEY = Read-Host 'Supabase publishable key'
Set-SessionSecret 'RECRUITFLOW_DB_PASSWORD' 'Restricted database role password'
Set-SessionSecret 'SUPABASE_SERVICE_ROLE_KEY' 'Supabase service-role key'
```

The publishable and service-role keys are available in Supabase Project Settings under API Keys. Keep the service-role key on the server. If the project uses a different Supabase project, update the URL and database configuration to match.

For store and team APIs, enable the organization datasource after its migration and restricted role have been set up in Supabase.

```powershell
$env:RECRUITFLOW_ORG_DB_ENABLED = 'true'
Set-SessionSecret 'RECRUITFLOW_ORG_DB_PASSWORD' 'Organization database role password'
```

Start Quarkus in this same window.

```powershell
$env:QUARKUS_HTTP_ACCESS_LOG_ENABLED = 'true'
.\mvnw.cmd quarkus:dev
```

Leave the server running. After changing environment variables, stop it with Ctrl+C and restart it from the configured window.

### Fix the Supabase Admin API configuration

If `GET /api/v1/admin/recruiters` returns
`{"message":"Supabase Auth Admin API is not configured."}`, the running backend has no service-role key configured.

1. Stop Quarkus with Ctrl+C.
2. In Supabase Project Settings → API Keys, copy the project's `service_role` key.
3. In the same PowerShell window, run the following. Paste the key at the hidden prompt and press Enter.

```powershell
$key = Read-Host 'Paste service_role key' -AsSecureString
$env:SUPABASE_SERVICE_ROLE_KEY = [System.Net.NetworkCredential]::new('', $key).Password
$key.Dispose()

[string]::IsNullOrWhiteSpace($env:SUPABASE_SERVICE_ROLE_KEY)
```

The last command should return `False`. If it returns `True`, repeat the prompt and paste the key. Hidden input displays no characters.

4. Restart from the same window with the correct Maven wrapper command.

```powershell
.\mvnw.cmd quarkus:dev
```

5. Log in again in Postman as a `SUPER_ADMIN` and send `GET {{localBaseUrl}}/api/v1/admin/recruiters` with the returned Bearer access token.

Keep the service-role key on the backend only. Never paste it into chat, Postman, frontend code, or Git.

## Check health

In a second PowerShell window run

```powershell
Invoke-RestMethod 'http://localhost:8080/q/health/live' | ConvertTo-Json -Depth 5
Invoke-RestMethod 'http://localhost:8080/q/health/ready' | ConvertTo-Json -Depth 5
```

Look for `UP`. A running HTTP server can still have a database readiness failure.

## Set up Postman

1. Import `api/HR Recruiter WF.postman_collection.json` and `api/HR Recruiter WF.postman_environment.json`.
2. Select the Local environment and set `localBaseUrl` to `http://localhost:8080`.
3. Open the Local requests in the collection.
4. Log in with an existing account using `POST {{localBaseUrl}}/api/v1/auth/login` and a JSON body.

```json
{
  "email": "admin@example.com",
  "password": "<your-account-password>"
}
```

Replace the example with your own account. Copy the returned `accessToken` into Postman's Bearer Token authorization field for protected requests. Use a Super Admin account for admin requests. Keep tokens and passwords out of exported environments and Git.

## Test in order

### Super Admin

Use a `SUPER_ADMIN` token.

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/v1/admin/recruiters` | List recruiters |
| POST | `/api/v1/admin/users` | Create a user |
| PUT | `/api/v1/admin/users/{userId}/role` | Change role |
| DELETE | `/api/v1/admin/users/{userId}/role` | Clear role |
| DELETE | `/api/v1/admin/users/{userId}` | Permanently delete account |

Example create-user body using fictional data

```json
{
  "email": "teamlead@example.com",
  "password": "<unique-password-12-to-128-characters>",
  "role": "TEAM_LEAD"
}
```

Supported roles are `SUPER_ADMIN`, `MANAGER`, `TEAM_LEAD`, and `RECRUITER`. Use test accounts for write and delete requests. Active assignments must be removed before deleting accounts or clearing roles.

### Manager

Log in as a `MANAGER` and replace IDs with values returned by the API.

| Method | Path | Purpose |
| --- | --- | --- |
| GET, POST | `/api/v1/manager/stores` | List or create stores |
| GET, PUT, DELETE | `/api/v1/manager/stores/{storeId}` | Read, update, or archive a store |
| GET | `/api/v1/manager/available-managers` | Find managers |
| PUT | `/api/v1/manager/stores/{storeId}/manager` | Transfer ownership |
| GET | `/api/v1/manager/available-team-leads` | Find team leads |
| GET, POST | `/api/v1/manager/stores/{storeId}/team-leads` | List or assign leads |
| DELETE | `/api/v1/manager/stores/{storeId}/team-leads/{teamLeadId}` | Unassign a lead |
| GET | `/api/v1/manager/available-recruiters` | Find available recruiters |
| GET, POST | `/api/v1/manager/stores/{storeId}/team-leads/{teamLeadId}/recruiters` | List or assign recruiters |
| DELETE | `/api/v1/manager/stores/{storeId}/team-leads/{teamLeadId}/recruiters/{recruiterId}` | Unassign a recruiter |

Example store body

```json
{
  "storeCode": "TEST-001",
  "name": "Test Store",
  "location": "Manila"
}
```

For assignment and ownership transfer requests, send `{"userId":"<user-id>"}`. Assign the team lead before the recruiter.

### Recruiter and Team Lead

Log in separately for each role and use its own token.

| Role | Method | Path |
| --- | --- | --- |
| RECRUITER | GET | `/api/v1/recruiter/progress` |
| RECRUITER | PUT | `/api/v1/recruiter/progress/{periodStart}` |
| TEAM_LEAD | GET | `/api/v1/team-lead/stores` |
| TEAM_LEAD | GET | `/api/v1/team-lead/recruiters` |
| TEAM_LEAD | GET | `/api/v1/team-lead/recruiters/{recruiterId}/progress` |

For the progress PUT, use a completed date range and an actively assigned recruiter.

```json
{
  "periodEnd": "2026-11-07",
  "candidatesReviewed": 12,
  "candidatesContacted": 8,
  "interviewsScheduled": 3,
  "notes": "Test weekly summary"
}
```

Use `2026-11-01` as the period start for this example. Counts must be nonnegative. Progress is self-reported.

## Troubleshooting

| Response or symptom | Check |
| --- | --- |
| SCRAM authentication but no password | Set `RECRUITFLOW_DB_PASSWORD` in the server's PowerShell session. |
| Supabase Auth is not configured | Set `SUPABASE_PUBLISHABLE_KEY` and restart. |
| Supabase Auth Admin API is not configured | Set `SUPABASE_SERVICE_ROLE_KEY` and restart. |
| 401 | Check the login credentials or refresh the Bearer token. |
| 403 | Check the account's role and assignment. Log in again after a role change. |
| Organization API returns 503 | Check the organization datasource flag, password, and migration. |
| No request logs | Enable `QUARKUS_HTTP_ACCESS_LOG_ENABLED` before starting Quarkus. |

Never log or share passwords, tokens, service-role keys, or applicant information. Rotate credentials that have been exposed.

## References

- [API reference](API_REFERENCE.md) covers routes, roles, payloads, and constraints.
- [Backend run guide](RUN_BACKEND.md) covers local configuration and deployment.
- [Postman collection instructions](api/README.md) cover the local and live requests.
