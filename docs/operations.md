---
title: Backup, restore and upgrade
---

# Backup, restore and upgrade

Run these commands in the folder that has your `docker-compose.yml`.

## Back up

You need three things: the database, the files, and your `.env`.

```bash
docker compose exec -T trajectory-db pg_dump -U trajectory_user -Fc trajectory > trajectory.dump
tar czf trajectory-files.tar.gz data/uploads data/avatars
cp .env trajectory.env
```

Copy all three to another machine. They hold medical records and your secrets, so encrypt them if they leave your network. [restic](https://restic.net) and [BorgBackup](https://www.borgbackup.org) both do that.

Don't copy `data/db` while the database is running. The copy may not start.

If `tar` says permission denied, run it with `sudo`. The container owns those folders.

### Every night

Save this as `backup.sh` next to `docker-compose.yml`, and run `chmod +x backup.sh`:

```bash title="backup.sh"
#!/bin/sh
set -eu
cd "$(dirname "$0")"
umask 077
mkdir -p backups
day=$(date +%F)
docker compose exec -T trajectory-db pg_dump -U trajectory_user -Fc trajectory > "backups/$day.dump"
tar czf "backups/$day-files.tar.gz" data/uploads data/avatars
find backups -type f -mtime +30 -delete
```

Then add a line to root's crontab with `sudo crontab -e`, using your own path:

```text
0 3 * * * /opt/trajectory/backup.sh
```

This keeps 30 days in `backups/`. You still have to copy that folder somewhere else. Try a restore once, so you know it works.

## Restore

On a new server, [install](./quick-start.md) first with your saved `.env`, then put the backup files in the same folder.

This replaces everything in Trajectory with what is in the backup:

```bash
docker compose stop trajectory
docker compose up -d --wait trajectory-db
docker compose exec -T trajectory-db dropdb -U trajectory_user --if-exists --force trajectory
docker compose exec -T trajectory-db createdb -U trajectory_user trajectory
docker compose exec -T trajectory-db pg_restore -U trajectory_user -d trajectory --clean --if-exists < trajectory.dump
sudo tar xzf trajectory-files.tar.gz
docker compose up -d
```

`tar` puts files back but doesn't remove ones added since. They do no harm.

## Upgrade

1. Read the [release notes](https://github.com/trajectoryapp/trajectory/releases).
2. [Back up](#back-up).
3. If you pinned a version, change `TRAJECTORY_VERSION` in `.env`.
4. Pull and restart:

   ```bash
   docker compose pull
   docker compose up -d
   docker compose logs trajectory
   ```

The app updates the database when it starts.

### If you installed before 0.2.2

The image moved. The old address, `ghcr.io/dodgerbluee/trajectory`, still works but gets no new versions. In `docker-compose.yml`, change the image line to:

```yaml
    image: ghcr.io/trajectoryapp/trajectory:${TRAJECTORY_VERSION:-latest}
```

If `TRAJECTORY_VERSION` in `.env` is older than `0.2.2`, change that too. Then pull and restart as above. Your data stays where it is.

### Which version to run

| `TRAJECTORY_VERSION` | You get |
|---|---|
| `0.2.2` | Exactly that release |
| `0.2` | The newest fix for 0.2 |
| `latest` | The newest release that has been tested on a fresh install. It can be a little behind. |

Pinning a version means an upgrade happens only when you decide.

### Go back to an older version

Database changes only go forward, so an older version may not work with a newer database. To go back:

1. Set `TRAJECTORY_VERSION` to the version you had. For anything older than 0.2.2, also change the image back to `ghcr.io/dodgerbluee/trajectory`.
2. Follow [Restore](#restore) with the backup from before the upgrade.

Anything you entered after that backup is lost.

## If you installed with `docker-compose.prod.yml`

The first compose file was called `docker-compose.prod.yml` and kept its data in `/docker/trajectory`. The new one uses `./data`. If you take the new file as it is, Trajectory starts with an empty database. Your old data is still there, but the app isn't looking at it.

To upgrade:

1. Back up. Use `/docker/trajectory/uploads_data` and `/docker/trajectory/avatars_data` in the `tar` command.
2. Stop the old containers. This doesn't delete your data:

   ```bash
   docker compose -f docker-compose.prod.yml down
   ```

3. Get the [new `docker-compose.yml`](https://github.com/trajectoryapp/trajectory/blob/main/deploy/docker-compose.yml), and put your old volume lines back:

   ```yaml
   services:
     trajectory:
       volumes:
         - /docker/trajectory/uploads_data:/app/uploads
         - /docker/trajectory/avatars_data:/app/avatars
     trajectory-db:
       volumes:
         - /docker/trajectory/data:/var/lib/postgresql/data
   ```

4. Keep your `.env`. Don't change `DB_PASSWORD`.
5. Check `JWT_SECRET` and `JWT_REFRESH_SECRET`. The app now refuses to start if they are shorter than 32 characters, the same as each other, or still example text. New ones sign everyone out, and nothing else.
6. If `.env` sets `APP_PORT`, it is now the port on your server. Remove the line to keep 3007.
7. Run `docker compose up -d`.

Registration is now closed once there is a user. Send [invite links](./user-guide/first-time-setup.md#let-others-in), or open it under **Admin**, **Sign-in**.
