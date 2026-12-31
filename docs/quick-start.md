---
title: Install
---

# Install

You need a machine that runs Docker with the Compose plugin (`docker compose version` should print a version). The image is built for amd64 and arm64, so a Raspberry Pi with a 64-bit system works.

It uses little: the two images take about 750 MB of disk, a new database about 50 MB, and both containers together about 200 MB of memory when idle. Attachments come on top.

If you use Portainer or Dockge, read [that section](#portainer-and-dockge) first.

## 1. Get the files

Make a folder and download both files into it:

```bash
mkdir trajectory && cd trajectory
curl -fsSL -o docker-compose.yml https://raw.githubusercontent.com/trajectoryapp/trajectory/main/deploy/docker-compose.yml
curl -fsSL -o .env https://raw.githubusercontent.com/trajectoryapp/trajectory/main/deploy/.env.example
```

Or make the two files yourself and paste in what is below. They are the same.

You don't need to change `docker-compose.yml`:

```yaml title="docker-compose.yml"
# Trajectory and its database. Setup: https://github.com/trajectoryapp/trajectory#quick-start
# Everything it stores is in ./data next to this file.

name: trajectory

services:
  trajectory:
    image: ghcr.io/trajectoryapp/trajectory:${TRAJECTORY_VERSION:-latest}
    container_name: trajectory
    restart: unless-stopped
    ports:
      - "${APP_PORT:-3007}:5017"
    volumes:
      - ./data/uploads:/app/uploads
      - ./data/avatars:/app/avatars
    environment:
      DATABASE_URL: postgresql://${POSTGRES_USER:-trajectory_user}:${DB_PASSWORD:?Set DB_PASSWORD in .env}@trajectory-db:5432/${POSTGRES_DB:-trajectory}
      JWT_SECRET: ${JWT_SECRET:?Set JWT_SECRET in .env}
      JWT_REFRESH_SECRET: ${JWT_REFRESH_SECRET:?Set JWT_REFRESH_SECRET in .env}
      TZ: ${TZ:-UTC}
      TRUST_PROXY: ${TRUST_PROXY:-}
      OAUTH_PROVIDER: ${OAUTH_PROVIDER:-}
      OAUTH_CLIENT_ID: ${OAUTH_CLIENT_ID:-}
      OAUTH_CLIENT_SECRET: ${OAUTH_CLIENT_SECRET:-}
      OAUTH_ISSUER_URL: ${OAUTH_ISSUER_URL:-}
      OAUTH_SCOPES: ${OAUTH_SCOPES:-}
      OAUTH_AUTO_REGISTER: ${OAUTH_AUTO_REGISTER:-}
      OAUTH_ALLOW_LOCAL_LOGIN: ${OAUTH_ALLOW_LOCAL_LOGIN:-}
    depends_on:
      trajectory-db:
        condition: service_healthy

  trajectory-db:
    image: postgres:16-alpine
    container_name: trajectory-db
    restart: unless-stopped
    volumes:
      - ./data/db:/var/lib/postgresql/data
    environment:
      POSTGRES_DB: ${POSTGRES_DB:-trajectory}
      POSTGRES_USER: ${POSTGRES_USER:-trajectory_user}
      POSTGRES_PASSWORD: ${DB_PASSWORD}
      TZ: ${TZ:-UTC}
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U $$POSTGRES_USER -d $$POSTGRES_DB"]
      interval: 5s
      retries: 20
```

This is `.env`, in the same folder:

```bash title=".env"
# Copy to .env next to docker-compose.yml and fill in the first three.

# Make a different value for each with: openssl rand -hex 32
DB_PASSWORD=
JWT_SECRET=
JWT_REFRESH_SECRET=

# Decides which day "today" is, for example Europe/Berlin or America/New_York
TZ=UTC

# Port on this machine
APP_PORT=3007

# Image version. "latest" is the newest tested release; a version such as 0.2.2 stays put.
TRAJECTORY_VERSION=latest

# Behind a reverse proxy, set this to the number of proxies (usually 1), so that sign-in
# limits see each visitor and SSO gets the right address. Leave it empty without one.
TRUST_PROXY=

# Single sign-on, optional. You can also set it up in the app under Admin.
# OAUTH_PROVIDER=generic_oidc        # or authentik
# OAUTH_CLIENT_ID=
# OAUTH_CLIENT_SECRET=
# OAUTH_ISSUER_URL=
# OAUTH_AUTO_REGISTER=true           # create an account at someone's first sign-in
# OAUTH_ALLOW_LOCAL_LOGIN=true       # false turns password sign-in off
```

## 2. Fill in the secrets

`DB_PASSWORD`, `JWT_SECRET` and `JWT_REFRESH_SECRET` have to be filled in. Run this three times and put a different result after each `=`:

```bash
openssl rand -hex 32
```

A password generator works too. Use at least 32 letters and numbers.

Set `TZ` to your time zone as well. The rest can stay as it is.

Keep to letters and numbers for `DB_PASSWORD`, because it goes into a connection URL. Nothing starts while one of them is empty, and the app stops if a JWT secret is shorter than 32 characters, still the example text, or the same as the other.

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

[Settings](./settings.md) lists everything you can put in `.env`.

## Portainer and Dockge

You don't need the commands above. Make up the three secrets first, with `openssl rand -hex 32` on any computer or a password generator.

**Portainer.** Add a stack, choose the web editor and paste the `docker-compose.yml` above. Portainer keeps stacks in its own folder, so change the three `./data/...` paths to full paths on your server, such as `/opt/trajectory/data/db`. Under **Environment variables**, add `DB_PASSWORD`, `JWT_SECRET`, `JWT_REFRESH_SECRET` and `TZ`. Then deploy the stack.

**Dockge.** Create a stack named `trajectory`, paste the `docker-compose.yml`, and paste the `.env` with your secrets filled in. The `./data` paths can stay. They end up in the stack's folder.

This was tested with Trajectory 0.2.2 in Portainer 2.45.6 and Dockge 1.5.0.

These pages use `docker compose` commands, which only work in the folder with the compose file. For a Portainer stack, use the container names instead: `docker logs trajectory` for the setup code, and `docker exec -i trajectory-db` where a page says `docker compose exec -T trajectory-db`.

## Before you use it for real

[Set up backups](./operations.md). If you want to open it from outside your home, read about [HTTPS](./reverse-proxy.md) first.
