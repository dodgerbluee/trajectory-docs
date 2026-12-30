---
title: Install
---

# Install

You need a machine that runs Docker with the Compose plugin (`docker compose version` should print a version). The image is built for amd64 and arm64, so a Raspberry Pi with a 64-bit system works.

## 1. Get the files

```bash
mkdir trajectory && cd trajectory
curl -fsSL -o docker-compose.yml https://raw.githubusercontent.com/dodgerbluee/trajectory/main/deploy/docker-compose.yml
curl -fsSL -o .env https://raw.githubusercontent.com/dodgerbluee/trajectory/main/deploy/.env.example
```

## 2. Fill in the secrets

Run this three times and put each result in `.env`:

```bash
openssl rand -hex 32
```

```bash title=".env"
DB_PASSWORD=<first value>
JWT_SECRET=<second value>
JWT_REFRESH_SECRET=<third value>
```

Keep to letters and numbers for `DB_PASSWORD`, because it goes into a connection URL. Use a different value for each one. Nothing starts while one of them is empty, and the app stops if a JWT secret is shorter than 32 characters, still the example text, or the same as the other.

Set `DB_PASSWORD` before the first start. PostgreSQL stores it when it creates the database, and changing `.env` later doesn't change it.

## 3. Start it

```bash
docker compose up -d
```

Open `http://<server>:3007`. The app asks for a one-time code. Find it in the log:

```bash
docker compose logs trajectory
```

[First-time setup](./user-guide/first-time-setup.md) takes it from there.

## What you get

| Service | What it is | Data on your disk |
|---|---|---|
| `trajectory` | The web app and its API | `./data/uploads`, `./data/avatars` |
| `trajectory-db` | PostgreSQL 16 | `./data/db` |

The database isn't published to your network. Only the app can reach it.

## Settings

All of these go in `.env`. Run `docker compose up -d` after a change.

| Variable | Default | What it does |
|---|---|---|
| `DB_PASSWORD` | none | Database password. Required. |
| `JWT_SECRET` | none | Signs access tokens. Required. |
| `JWT_REFRESH_SECRET` | none | Signs refresh tokens. Required. |
| `TRAJECTORY_VERSION` | `latest` | Image tag to run, such as `1.8.0`, `1.8` or `1`. No `v` in front. |
| `APP_PORT` | `3007` | Port on your server. |
| `TZ` | `UTC` | Your time zone, such as `America/Chicago`. It decides which day is today. |
| `TRUST_PROXY` | not set | Set to `1` behind one reverse proxy. See [Reverse proxy](./reverse-proxy.md). |
| `OAUTH_*` | not set | See [Single sign-on](./sso.md). |

## Portainer

Paste `docker-compose.yml` into a new stack and add the variables under **Environment variables**. Portainer keeps stacks in its own folder, so replace the `./data/...` paths with full paths on your server.

## Before you use it for real

Put it [behind HTTPS](./reverse-proxy.md) if you open it from outside your home, and [set up backups](./operations.md).
