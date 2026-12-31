---
title: Settings
---

# Settings

These go in `.env`, next to `docker-compose.yml`. Run `docker compose up -d` after a change. In Portainer, change the stack's environment variables and update the stack.

What an administrator can change in the app is under [Administrators](./user-guide.md#administrators).

## Required

| Variable | What it does |
|---|---|
| `DB_PASSWORD` | Password of the database. Letters and numbers only. Used when the database is first created, so changing it later [takes one more step](./troubleshooting.md#the-app-keeps-restarting). |
| `JWT_SECRET` | Signs the tokens that keep people signed in. At least 32 characters. |
| `JWT_REFRESH_SECRET` | The same, for the longer-lived tokens. Has to be different from `JWT_SECRET`. |

You can change the two JWT secrets at any time. Everyone then has to sign in again, and nothing else is lost.

## Optional

| Variable | Default | What it does |
|---|---|---|
| `TRAJECTORY_VERSION` | `latest` | Image tag to run, such as `0.2.2` or `0.2`. No `v` in front. See [Which version to run](./operations.md#which-version-to-run). |
| `APP_PORT` | `3007` | Port on your server. |
| `TZ` | `UTC` | Your time zone, such as `America/Chicago`. It decides which day is today. |
| `TRUST_PROXY` | not set | Set to `1` behind one reverse proxy. See [HTTPS](./reverse-proxy.md). |
| `POSTGRES_DB` | `trajectory` | Name of the database. |
| `POSTGRES_USER` | `trajectory_user` | User of the database. |

Leave `POSTGRES_DB` and `POSTGRES_USER` alone unless you have a reason. They only count when the database is first created, and the commands in these pages use the defaults.

## Single sign-on

You can set this up in the app instead. [Single sign-on](./sso.md) explains both.

| Variable | Default | What it does |
|---|---|---|
| `OAUTH_PROVIDER` | not set | `authentik` or `generic_oidc` |
| `OAUTH_CLIENT_ID` | not set | From your provider |
| `OAUTH_CLIENT_SECRET` | not set | From your provider |
| `OAUTH_ISSUER_URL` | not set | The provider's issuer URL |
| `OAUTH_SCOPES` | `openid,profile,email` | Separated by commas |
| `OAUTH_AUTO_REGISTER` | `true` | `false` stops new accounts |
| `OAUTH_ALLOW_LOCAL_LOGIN` | `true` | `false` turns off username and password sign-in for everyone except administrators. Ignored while there is no provider. |

## Without the compose file

If you write your own setup, this is what the image needs. The compose file takes care of all of it.

| In the container | What it is |
|---|---|
| `DATABASE_URL` | `postgresql://user:password@host:5432/database` |
| `JWT_SECRET`, `JWT_REFRESH_SECRET` | As above |
| Port `5017` | The web app and the API, over HTTP. `APP_PORT` inside the container changes it, but the image's health check only looks at 5017. |
| `/app/uploads` | Attachments. Keep it on a volume. |
| `/app/avatars` | Photos of people. Keep it on a volume. |

The container starts as root, gives both folders to user ID 1001, and then runs the app as that user.
