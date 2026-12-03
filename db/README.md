# Database schema outline

Provisioned in Neon project `lexconnect`, database `lexconnect`, default branch `main`.

Core tables:
- `locations`
- `practice_areas`
- `app_users`
- `advocate_profiles`
- `advocate_practice_areas`
- `advocate_verification_documents`
- `advocate_availability`
- `consultation_requests`
- `consultation_messages`
- `appointments`
- `appointment_status_history`
- `notifications`
- `complaints`
- `audit_logs`

The database currently contains structure and lookup seed data, not real user or advocate records. Configure authentication and enforce authorization in server-side code before enabling user-facing writes. Verification document storage must use private object storage and short-lived access URLs.