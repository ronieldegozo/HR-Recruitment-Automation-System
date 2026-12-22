# Sample API calls

## Health

```http
# Access: Public
GET {{localBaseUrl}}/q/health/live
# Access: Public
GET {{localBaseUrl}}/q/health/ready
```

## Authentication and Super Admin

```http
# Access: Public
POST {{localBaseUrl}}/api/v1/auth/login
```

```json
{
  "email": "admin@example.com",
  "password": "<password>"
}
```

```http
# Access: SUPER_ADMIN
GET {{localBaseUrl}}/api/v1/admin/recruiters
```

```http
# Access: SUPER_ADMIN
POST {{localBaseUrl}}/api/v1/admin/users
```

```json
{
  "email": "teamlead@example.com",
  "password": "<unique-password-12-to-128-characters>",
  "role": "TEAM_LEAD"
}
```

```http
# Access: SUPER_ADMIN
PUT {{localBaseUrl}}/api/v1/admin/users/{userId}/role
```

```json
{
  "role": "MANAGER"
}
```

```http
# Access: SUPER_ADMIN
DELETE {{localBaseUrl}}/api/v1/admin/users/{userId}/role
# Access: SUPER_ADMIN
DELETE {{localBaseUrl}}/api/v1/admin/users/{userId}
```

## Manager

```http
# Access: MANAGER
GET {{localBaseUrl}}/api/v1/manager/stores
# Access: MANAGER
GET {{localBaseUrl}}/api/v1/manager/stores/{storeId}
```

```http
# Access: MANAGER
POST {{localBaseUrl}}/api/v1/manager/stores
```

```json
{
  "storeCode": "TEST-001",
  "name": "Test Store",
  "location": "Manila"
}
```

```http
# Access: MANAGER
PUT {{localBaseUrl}}/api/v1/manager/stores/{storeId}
```

```json
{
  "name": "Test Store North",
  "location": "Quezon City"
}
```

```http
# Access: MANAGER
DELETE {{localBaseUrl}}/api/v1/manager/stores/{storeId}
# Access: MANAGER
GET {{localBaseUrl}}/api/v1/manager/available-managers
```

```http
# Access: MANAGER
PUT {{localBaseUrl}}/api/v1/manager/stores/{storeId}/manager
```

```json
{
  "userId": "<manager-user-id>"
}
```

```http
# Access: MANAGER
GET {{localBaseUrl}}/api/v1/manager/available-team-leads
# Access: MANAGER
GET {{localBaseUrl}}/api/v1/manager/stores/{storeId}/team-leads
```

```http
# Access: MANAGER
POST {{localBaseUrl}}/api/v1/manager/stores/{storeId}/team-leads
```

```json
{
  "userId": "<team-lead-user-id>"
}
```

```http
# Access: MANAGER
DELETE {{localBaseUrl}}/api/v1/manager/stores/{storeId}/team-leads/{teamLeadId}
# Access: MANAGER
GET {{localBaseUrl}}/api/v1/manager/available-recruiters
# Access: MANAGER
GET {{localBaseUrl}}/api/v1/manager/stores/{storeId}/team-leads/{teamLeadId}/recruiters
```

```http
# Access: MANAGER
POST {{localBaseUrl}}/api/v1/manager/stores/{storeId}/team-leads/{teamLeadId}/recruiters
```

```json
{
  "userId": "<recruiter-user-id>"
}
```

```http
# Access: MANAGER
DELETE {{localBaseUrl}}/api/v1/manager/stores/{storeId}/team-leads/{teamLeadId}/recruiters/{recruiterId}
```

## Team Lead

```http
# Access: TEAM_LEAD
GET {{localBaseUrl}}/api/v1/team-lead/stores
# Access: TEAM_LEAD
GET {{localBaseUrl}}/api/v1/team-lead/recruiters
# Access: TEAM_LEAD
GET {{localBaseUrl}}/api/v1/team-lead/recruiters/{recruiterId}/progress
```

## Recruiter

```http
# Access: RECRUITER
GET {{localBaseUrl}}/api/v1/recruiter/progress
```

```http
# Access: RECRUITER
PUT {{localBaseUrl}}/api/v1/recruiter/progress/2026-11-01
```

```json
{
  "periodEnd": "2026-11-07",
  "candidatesReviewed": 12,
  "candidatesContacted": 8,
  "interviewsScheduled": 3,
  "notes": "Test weekly summary"
}
```
