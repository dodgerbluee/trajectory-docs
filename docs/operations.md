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
docker compose exec -T trajectory-db pg_dump -U trajectory_user -Fc trajectory > backups/new.dump
mv backups/new.dump "backups/$day.dump"
tar czf "backups/$day-files.tar.gz" data/uploads data/avatars
cp .env "backups/$day.env"
find backups -type f -mtime +30 -delete
```

Then add a line to root's crontab with `sudo crontab -e`, using your own path:

```text
0 3 * * * /opt/trajectory/backup.sh
```

This keeps 30 days in `backups/`. You still have to copy that folder somewhere else. If a step fails, the script stops there and deletes nothing.

### Check a backup

This loads a backup into a second database, counts what is in it, and removes it again. It doesn't touch your records. Use the name of your own file in the second command:

```bash
docker compose exec -T trajectory-db createdb -U trajectory_user trajectory_check
docker compose exec -T trajectory-db pg_restore -U trajectory_user -d trajectory_check --exit-on-error < trajectory.dump
docker compose exec -T trajectory-db psql -U trajectory_user -d trajectory_check -c "SELECT (SELECT count(*) FROM people) AS people, (SELECT count(*) FROM visits) AS visits, (SELECT count(*) FROM illnesses) AS illnesses"
docker compose exec -T trajectory-db dropdb -U trajectory_user trajectory_check
```

`pg_restore` prints nothing if the backup is good. To see which files are in the other half, run `tar tzf trajectory-files.tar.gz`.

## Restore

Put the backup files in the folder with `docker-compose.yml`. A nightly backup has a date in its names, so rename the two files to `trajectory.dump` and `trajectory-files.tar.gz`.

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

## Move to a new server

1. On the old server, stop the app so that nothing changes, and [back up](#back-up):

   ```bash
   docker compose stop trajectory
   ```

2. On the new server, make a folder with `docker-compose.yml`, your saved `.env`, and the backup files. Don't start anything yet.
3. Run the commands under [Restore](#restore). They create the database too.
4. Sign in and look at a few records and files. Then run `docker compose down` on the old server.

If you lost `.env`, make a new one with new secrets. The backup still works. Everyone has to sign in again, and single sign-on has to be set again if it was in `.env`.

If the address changes, update the redirect URL at your [single sign-on](./sso.md) provider. On phones, install the app again from the new address.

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

The app updates the database when it starts. It doesn't look for new versions, so watch the repository for releases on GitHub. The version you run is at the bottom of the account menu.

### To 0.3.0 or later

[Back up](#back-up) first. This version changes how passwords and single sign-on links are stored, and older versions can't read the new ones. The only way back is to [restore a backup](#go-back-to-an-older-version).

### PostgreSQL

Keep the database on `postgres:16-alpine`. `docker compose pull` gets fixes for 16. PostgreSQL 17 or newer won't start on data from 16, so don't change that number, and don't let an update tool change it.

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

## Watch that it is running

`http://<server>:3007/health` answers `{"status":"ok"}` without signing in. It says that the app is running, and doesn't check the database after the start. `docker compose ps` shows the health of both containers.

## Uninstall

[Export](./user-guide.md#export) or [back up](#back-up) first if you may want the records later. This stops Trajectory and removes its containers. Your data stays in `data/`:

```bash
docker compose down
```

To delete the data as well, delete the folder. This can't be undone. The containers own some of the files, so it needs `sudo`:

```bash
cd ..
sudo rm -rf trajectory
```
