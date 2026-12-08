# EduCore School Management System

Premium modern school management system built with Next.js, React, TypeScript, PostgreSQL, Supabase helpers, Framer Motion, Recharts, and reusable UI components.

## Repo layout

- `web/` — Next.js web app
- `mobile/` — Expo mobile app
- `shared/` — TypeScript shared by both

Run `npm install` and the `npm run ...` scripts from the repo root.

## Navigation flow

```
Landing Page (/)  ->  Login (/login)  ->  Authentication  ->  Role dashboard
```

After login each user is redirected to their own dashboard:

| Role    | Dashboard route        |
| ------- | ---------------------- |
| Admin   | `/admin/dashboard`     |
| Teacher | `/teacher/dashboard`   |
| Student | `/student/dashboard`   |
| Parent  | `/parent/dashboard`    |

Accounts can be registered through the app, and administrators can manage users
from **`/admin/users`** (Create / Edit / Delete / Reset password / Search / Filter).

Route protection: a signed-in user may only open the dashboard matching their
role; anyone else is redirected to their own. The guard lives in
`components/dashboard/DashboardApp.tsx`, with `middleware.ts` normalizing routes
and applying security headers.

## Modules

- Public landing page + login-only authentication (forgot-password supported)
- Role-based dashboards: Admin, Teacher, Student, Parent
- Admin user management (`/admin/users`)
- Students, teachers, classes
- Attendance, grades, payments
- Timetable, announcements, settings
- Responsive glassmorphism UI with dark/light mode
- Production PostgreSQL APIs for school resources

## Authentication

Web authentication is handled by the app's server-side API and PostgreSQL; it
does not switch to a client-side demo when Supabase variables are missing.
Set `DATABASE_URL` before running the app. User accounts and role data are
stored in PostgreSQL. The app supports account registration and administrator
user management; the old four-account demo credentials are not valid login
instructions.

## Supabase Storage (optional)

Supabase is used for private lesson-file storage, not web authentication. To
enable it, configure `SUPABASE_URL` and the server-only
`SUPABASE_SERVICE_ROLE_KEY`. Keep the service role key out of client code and
public repositories.

## Android Firebase config

Keep `mobile/google-services.json` on your development machine; Git ignores it.
For EAS builds, add the Firebase Android config in Expo's EAS Environment
Variables as a **file** variable named `GOOGLE_SERVICES_JSON`, and make it
available to the build profile you use. The Expo config reads that file path
when building. The Firebase client API key is included in the app package, so
restrict it to Firebase APIs in Google Cloud Console; do not use it as a server
credential.

## PostgreSQL Setup

Create `web/.env.local` from `web/.env.example`, then start PostgreSQL:

```bash
npm run db:up
```

The app initializes production school tables and seed data automatically on the first API request.

```bash
npm run dev
```

Production resource APIs:

- `GET /api/school/students`
- `GET /api/school/teachers`
- `GET /api/school/classes`
- `GET /api/school/attendance`
- `GET /api/school/grades`
- `GET /api/school/payments`
- `GET /api/school/timetable`
- `GET /api/school/announcements`
- `POST /api/school/:resource`
- `DELETE /api/school/:resource?id=...`

## Deploy

For Vercel, keep Root Directory empty or use `.`. Add `DATABASE_URL` in the
project environment variables. If Supabase lesson-file storage is enabled, also
add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`. Redeploy after changing
environment variables.
