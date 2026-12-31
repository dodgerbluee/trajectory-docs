---
title: Architecture
---

# Architecture

```text
browser ── HTTPS ── reverse proxy ── HTTP ── trajectory ── trajectory-db
                                                 │
                                       uploads and avatars on disk
```

Production is one app container and one PostgreSQL 16 container. The app container runs a Node.js server that answers `/api` and serves the built web page for everything else.

## Parts

| Part | Built with | Where |
|---|---|---|
| Web app | React, TypeScript, Vite, Radix Themes. The charts are its own SVG components. | `frontend/` |
| API | Express, TypeScript, `pg` with plain SQL | `backend/` |
| Schema | SQL files, applied when the server starts | `backend/migrations/` |

## Starting up

The server connects to the database, retrying while it comes up, then applies any migrations it hasn't run, loads its settings and single sign-on providers, and starts to listen. If the database or a migration fails, it exits with a message. `GET /health` answers once it is running.

`schema.sql` creates everything on a new database. Dated files after it change existing ones. The `migrations` table records what has run. There are no down migrations.

## Data

| Table | What it holds |
|---|---|
| `users`, `user_sessions` | Accounts and refresh tokens |
| `families`, `family_members`, `family_invites` | Who can see which records, and with which role |
| `people` | Everyone with a record. `user_id` links an adult to their own account. |
| `visits` | All five kinds of visit in one table, with measurements, vaccines and prescriptions |
| `illnesses` | Illness periods, linked to a visit if there was one |
| `visit_attachments`, `person_attachments` | Names and types of files. The files are on disk. |
| `audit_events` | Who changed what |
| `oauth_providers`, `instance_settings` | Server-wide settings |

Files are in `/app/uploads` and `/app/avatars`, and are sent through the API after an access check. They are never served as a plain folder.

## Access checks

A request carries a JWT in the `Authorization` header. The server works out the user from it, then checks that the user is a member of the family the person belongs to, with a role that allows the action. Those checks are in one place, `backend/src/features/families/service/family-access.ts`.

## Offline

A service worker keeps the app itself and recent `GET` responses in the browser. Changes need a connection. A new version waits until you accept it, so it can't drop a half-filled form.

## Releases

Merging to `main` publishes a `dev` image to `ghcr.io/trajectoryapp/trajectory`, for testing. Numbered releases are cut by hand. [semantic-release](https://semantic-release.gitbook.io) picks the version from the commit messages.
